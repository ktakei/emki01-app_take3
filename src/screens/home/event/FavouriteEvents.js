import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl, Alert, ActivityIndicator } from 'react-native';
import { VerticalContainer } from '../../../styles/styledComponent';
import Event from './Event';
import i18n from '../../../translations';
import { getListFavourite, removeFavourite } from '../../../repositories/remote/service/event';
import renderEmptyComponent from '../../../components/renderEmptyComponent';
import { colors } from '../../../styles';
import LoadingComponent from '../../../components/LoadingComponent';

export default function FavouriteEvents({ navigation }) {
  let onEndReachedCalledDuringMomentum = true;
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing] = useState(false);
  const [events, setEvents] = useState([]);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    navigation.addListener('focus', () => {
      getEvents().then(data => setEvents(data));
  })
  },[]);

  const getEvents = async (currentPage = 1) => {
    await setLoading(true);
    try {
      const response = await getListFavourite({page: currentPage});
      if (response.data.current_page === response.data.last_page) {
        setCanLoadMore(false);
      }
      return response.data.data;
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
          await setIsLoading(true);
          try {
            const response = await removeFavourite({events: [item.id]});
            if (response.status === 200) {
              Alert.alert(null, i18n.t('setting.favouriteEvent.deleteSuccess'), [
                { text: "OK", onPress: () => setIsLoading(false)}
              ]);
              setPage(1);
              setCanLoadMore(true);
              const newEvents = await getEvents(1);
              setEvents(newEvents);
            }
          } catch (e) {
            console.log(e);
          }
        }
      }
    ]);
  };

  const onLoadMore = async () => {
    if (canLoadMore) {
      const newEvents = await getEvents(page + 1);
      setEvents([...events, ...newEvents]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newEvents = await getEvents(1);
    setEvents(newEvents);
  };

  return (
    <VerticalContainer backgroundColor={colors.lightYellow}>
      <LoadingComponent loading={isLoading} />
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
        onEndReachedThreshold={0.3}
        onEndReached={() => {
          if (!onEndReachedCalledDuringMomentum) {
            onLoadMore();
            onEndReachedCalledDuringMomentum = true;
          }
        }}
        onMomentumScrollBegin={() => {
          onEndReachedCalledDuringMomentum = false;
        }}
        ListFooterComponent={() =>
          loading && <ActivityIndicator style={{paddingVertical: 20}} />
        }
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
