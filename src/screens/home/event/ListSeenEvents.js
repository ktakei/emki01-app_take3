import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';
import { VerticalContainer } from '../../../styles/styledComponent';
import LoadingComponent from '../../../components/LoadingComponent';
import Event from './Event';
import renderEmptyComponent from '../../../components/renderEmptyComponent';
import { seenEvents } from '../../../repositories/remote/service/event';

export default function ListSeenEvents({ navigation }) {
  let onEndReachedCalledDuringMomentum = true;
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [refreshing] = useState(false);

  useEffect(() => {
    getSeenEvents().then(data => setEvents(data.data));
  }, []);

  async function getSeenEvents(currentPage = 1) {
    await setLoading(true);

    try {
      const res = await seenEvents({page: currentPage});

      if (res.data.current_page === res.data.last_page) {
        setCanLoadMore(false);
      }
      return res.data;
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  }

  const onLoadMore = async () => {
    if (canLoadMore) {
      const newEvents = await getSeenEvents(page + 1);
      setEvents([...events, ...newEvents.data]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newEvents = await getSeenEvents(1);
    setEvents(newEvents.data.data);
  };

  return (
    <VerticalContainer>
      <LoadingComponent loading={loading} />
      <View style={{ flex: 1 }}>
        <FlatList
          data={events}
          renderItem={({item}) => (
            <Event
              hideIcon
              event={item}
              navigation={navigation}
              showStatus
              showSeenDate
            />
          )}
          keyExtractor={item => item.id.toString()}
          ListEmptyComponent={renderEmptyComponent}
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
          onEndReachedThreshold={0.3}
          refreshControl={(
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => onRefresh()}
            />
          )}
        />
      </View>
    </VerticalContainer>
  );
}
