import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { getList } from '../../../repositories/remote/service/event';
import Event from './Event';
import renderEmptyComponent from '../../../components/renderEmptyComponent';

export default function DataSearchEvent ({ route, navigation }) {
  let onEndReachedCalledDuringMomentum = true;
  const [loading, setLoading] = useState(false);
  const [refreshing] = useState(false);
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);

  useEffect(() => {
    getEvents().then(data => {
      setEvents(data.data);
    });
  }, [route.params.data]);

  const getEvents = async (currentPage = 1) => {
    await setLoading(true);
    try {
      const response = await getList({...route.params.data, page: currentPage});
        if (response.data.current_page === response.data.last_page) {
          setCanLoadMore(false);
        }
      return response.data;
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  };

  const onLoadMore = async () => {
    if (canLoadMore) {
      const newEvents = await getEvents(page + 1);
      setEvents([...events, ...newEvents.data]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newEvents = await getEvents(1);
    setEvents(newEvents.data);
  };

  return (
    <>
      <FlatList
        data={events}
        renderItem={({item}) => (
          <Event
            event={item}
            navigation={navigation}
            hideIcon
          />
        )}
        ListEmptyComponent={renderEmptyComponent}
        keyExtractor={item => item.id.toString()}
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

