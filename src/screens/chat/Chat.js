import React, { useEffect, useState } from 'react';
import { FlatList, View, LayoutAnimation } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import database from '@react-native-firebase/database';
import LoadingComponent from '../../components/LoadingComponent';
import ChatItem from './ChatItem';
import { colors } from '../../styles';

export default function Chat() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    init();
    let user = null;
    let onValueChange = null;

    async function init() {
      await setLoading(true);
      user = JSON.parse(await AsyncStorage.getItem('user'));
      onValueChange = database()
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
            const channelKey = item.key < user.id.toString() ?
              `${item.key}_${user.id.toString()}` :
              `${user.id.toString()}_${item.key}`
            channelsData.push({...item.val(), channelKey});
          });
          setChannels(channelsData);
          setLoading(false);
        });
    }

    return () => {
      if (user && onValueChange) {
        database()
          .ref(`users/${user.id}`)
          .off('value', onValueChange)
      }
    }
  }, []);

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
        keyExtractor={item => item._id}
        onEndReachedThreshold={0.3}
      />
    </View>
  );
}
