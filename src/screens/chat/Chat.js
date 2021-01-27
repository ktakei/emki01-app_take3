import React, { useEffect, useState } from 'react';
import { FlatList, View, LayoutAnimation, Text, StyleSheet } from 'react-native';
import database, { firebase } from '@react-native-firebase/database';
import { useSelector } from 'react-redux';
import LoadingComponent from '../../components/LoadingComponent';
import ChatItem from './ChatItem';
import i18n from '../../translations';
import { colors } from '../../styles';
import configs, { appEnv } from '../../constants/configs';

const databaseInstance = appEnv === 'prod' ? firebase.app().database(configs.FIREBASE_PROD_HOST) : database();

export default function Chat() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.authReducer.user);

  useEffect(() => {
    let onValueChange = null;
    if (user) {
      setLoading(true);
      onValueChange = databaseInstance
        .ref(`users/${user.id}`)
        .orderByChild('lastMessageAt')
        .limitToFirst(1000)
        .on('value', snapshot => {
          LayoutAnimation.configureNext({
            duration: 300,
            create: {
              type: LayoutAnimation.Types.easeInEaseOut,
              property: LayoutAnimation.Properties.opacity,
            },
            update: { type: LayoutAnimation.Types.easeInEaseOut },
          });
          const channelsData = [];
          snapshot.forEach(item => {
            const channelKey = parseInt(item.key, 10) <  parseInt(user.id.toString(), 10) ?
              `${item.key}_${user.id.toString()}` :
              `${user.id.toString()}_${item.key}`;
            channelsData.push({ ...item.val(), targetUser: item.key, channelKey });
          });
          setChannels(channelsData);
          setLoading(false);
        });
    }

    return () => {
      if (user && onValueChange) {
        databaseInstance
          .ref(`users/${user.id}`)
          .off('value', onValueChange);
      }
    };
  }, [user]);

  return (
    <View style={{backgroundColor: colors.white, flex: 1}}>
      <LoadingComponent loading={loading} />
      <FlatList
        contentContainerStyle={{paddingBottom: 30}}
        data={channels}
        renderItem={({ item }) => (
          <ChatItem
            key={item.channelKey}
            data={item}
          />
        )}
        ListEmptyComponent={(
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{i18n.t('chat.noChannel')}</Text>
          </View>
        )}
        keyExtractor={item => item.channelKey}
        onEndReachedThreshold={0.3}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    justifyContent: 'center',
    flexDirection: 'row'
  },
  emptyText: {
    paddingVertical: 20,
    fontSize: 15
  },
});
