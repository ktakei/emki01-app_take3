import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, FlatList } from 'react-native';
import { getList } from '../../../repositories/remote/service/event';
import Event from './Event';
import LoadingComponent from '../../../components/LoadingComponent';
import i18n from '../../../translations';

export default function CancelEvent ({ navigation}) {

  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents();
  }, []);

  const getEvents = async () => {
    await setLoading(true);
    try {
      const response = await getList({reject: true});
      if (response.status === 200) {
        setEvents(response.data.data);
      }
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  };

  const renderEmptyData = () => (
    <Text style={styles.dataNotFound}>
      {i18n.t('dataNotFound')}
    </Text>
  );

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
        ListEmptyComponent={renderEmptyData}
      />
    </>
  );
}

const styles = StyleSheet.create({
  dataNotFound: {
    marginTop: 10,
    alignItems: 'center',
    fontSize: 18,
    justifyContent: 'center',
    textAlign: 'center',
  },
});
