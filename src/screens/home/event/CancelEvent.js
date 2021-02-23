import React, { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { getList } from '../../../repositories/remote/service/event';
import Event from './Event';
import LoadingComponent from '../../../components/LoadingComponent';
import renderEmptyComponent from '../../../components/renderEmptyComponent';

export default function CancelEvent ({ navigation}) {

  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents();
  }, []);

  // eslint-disable-next-line consistent-return
  const getEvents = async () => {
    await setLoading(true);
    try {
      const response = await getList({cancel_registration: true});
      if (response.status === 200) {
        setEvents(response.data.data);
      }
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <LoadingComponent loading={loading} />
      <FlatList
        data={events}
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
      />
    </>
  );
}

