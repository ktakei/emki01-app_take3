import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import i18n from '../../../translations';
import { getList } from '../../../repositories/remote/service/event';
import LoadingComponent from '../../../components/LoadingComponent';
import Event from './Event';

export default function DataSearchEvent ({ route, navigation }) {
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

  const renderEmptyData = () => (
    <Text style={styles.notData}>
      {i18n.t('rateEvent.dataNotFound')}
    </Text>
  );

  return (
    <>
      <LoadingComponent loading={loading} />
      <FlatList
        data={events}
        renderItem={({item}) => (
          <Event
            event={item}
            navigation={navigation}
            hideIcon
          />
        )}
        ListEmptyComponent={renderEmptyData}
        keyExtractor={item => item.id.toString()}
        onEndReachedThreshold={0.3}
        onEndReached={() => onLoadMore()}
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

const styles = StyleSheet.create({
  notData: {
    marginTop: 10,
    alignItems: 'center',
    fontSize: 18,
    justifyContent: 'center',
    textAlign: 'center',
  },
});
