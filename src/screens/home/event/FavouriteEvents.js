import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, RefreshControl, Alert } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { VerticalContainer } from '../../../styles/styledComponent';
import Event from './Event';
import i18n from '../../../translations';
import { getListFavourite, removeFavourite } from '../../../repositories/remote/service/event';
import renderEmptyComponent from '../../../components/renderEmptyComponent';
import { colors } from '../../../styles';

export default function FavouriteEvents({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [refreshing] = useState(false);
  const [events, setEvents] = useState([]);

  useFocusEffect(
    useCallback(() => {
      checkReload();

      async function checkReload() {
        const shouldReload = JSON.parse(await AsyncStorage.getItem('shouldReloadListEvent'));
        if (shouldReload) {
          getEvents().then(data => {
            setEvents(data);
          });
          await AsyncStorage.setItem('shouldReloadListEvent', JSON.stringify(false));
        }
      }
    }, [])
  );

  useEffect(() => {
    getEvents().then(data => {
      setEvents(data);
    });
  }, []);

  const getEvents = async () => {
    await setLoading(true);
    try {
      const response = await getListFavourite();
      return response.data;
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  };

  const onRemove = async item => {
    Alert.alert(null, i18n.t('setting.favouriteEvent.confirmDelete'), [
      {
        text: i18n.t('common.no'),
        onPress: () => {},
        style: "cancel"
      },
      {
        text: i18n.t('common.yes'),
        onPress: async () => {
          await setLoading(true);
          try {
            const response = await removeFavourite({events: [item.id]});
            if (response.status === 200) {
              const index = events.findIndex(event => event.id === item.id);
              const copyEvents = [...events];
              copyEvents.splice(index, 1);
              setEvents(copyEvents);
              await AsyncStorage.setItem('shouldReloadListEvent', JSON.stringify(true));
              Alert.alert(null, i18n.t('setting.favouriteEvent.deleteSuccess'), [
                { text: "OK", onPress: () => setLoading(false)}
              ]);
            }
          } catch (e) {
            console.log(e);
          }
        }
      }
    ]);
  };

  const onRefresh = async () => {
    const newEvents = await getEvents();
    setEvents(newEvents);
  };

  return (
    <VerticalContainer backgroundColor={colors.lightYellow} >
      <FlatList
        data={events}
        style={{paddingTop: 15}}
        renderItem={({item}) => (
          <Event
            event={item}
            canRemove
            onRemove={() => onRemove(item)}
            navigation={navigation}
          />
        )}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={(
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => onRefresh()}
          />
        )}
      />
    </VerticalContainer>
  );
}
