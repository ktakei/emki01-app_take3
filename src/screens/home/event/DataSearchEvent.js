import React, { useCallback, useEffect, useState } from 'react';
import { Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import i18n from '../../../translations';
import { getList } from '../../../repositories/remote/service/event';
import LoadingComponent from '../../../components/LoadingComponent';
import Event from './Event';

export default function DataSearchEvent ({ route, navigation }) {
  const [loading, setLoading] = useState(false);
  const [refreshing] = useState(false);
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);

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
    if (route.params.data) {
      getEvents().then(data => {
        setEvents(data);
      });
    }
  }, [route.params.data]);

  useEffect(() => {
    getEvents().then(data => {
      setEvents(data);
    });
  }, []);

  const getEvents = async (currentPage = 1, searchText = '') => {
    await setLoading(true);
    try {
      const response = await getList({page: currentPage, search_text: searchText});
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
      const newEvents = await getEvents(page + 1, searchQuery);
      setEvents([...events, ...newEvents]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    setSearchQuery('');
    const newEvents = await getEvents(1, '');
    setEvents(newEvents);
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
        data={events.data}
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
