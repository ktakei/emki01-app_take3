import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { getList } from '../../../repositories/remote/service/event';
import Event from './Event';
import renderEmptyComponent from '../../../components/renderEmptyComponent';
import { colors } from '../../../styles';

export default function CancelEvent ({ navigation}) {

  let onEndReachedCalledDuringMomentum = true;
  const [refreshing] = useState(false);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(data => {
      setEvents(data);
    });
  }, []);

  // eslint-disable-next-line consistent-return
  const getEvents = async (currentPage = 1) => {
    await setLoading(true);
    try {
      const response = await getList({page: currentPage, cancel_registration: true});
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
    <>
      <FlatList
        data={events}
        style={{backgroundColor: colors.lightYellow}}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
            showStatus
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
    </>
  );
}

