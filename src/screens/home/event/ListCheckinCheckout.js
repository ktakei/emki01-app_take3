import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import colors from '../../../styles/colors';
import { bookingList } from '../../../repositories/remote/service/event';
import Event from './Event';
import LoadingComponent from '../../../components/LoadingComponent';
import i18n from '../../../translations';

export default function ListCheckinCheckout ({ navigation}) {

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', title: i18n.t('searchEvent.participating') },
    { key: 'second', title: i18n.t('searchEvent.participated') },
  ]);

  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);

    useEffect(() => {
      getBookingEvent();

      async function getBookingEvent() {
        await setLoading(true);
        const bookingEvents = await bookingList();
        setEvents(bookingEvents.data.data);
        setLoading(false);
      }
    }, []);

  const renderEmptyData = () => (
    <Text style={styles.dataNotFound}>
      {i18n.t('dataNotFound')}
    </Text>
  );

  const FirstRoute = () => (
    <View style={{ flex: 1 }}>
      <FlatList
        data={events.filter(item => item?.pivot?.participate === 1)}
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
    </View>
  );

  const SecondRoute = () => (
    <View style={{ flex: 1 }}>
      <FlatList
        data={events.filter(item => item?.pivot?.participate === -1)}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
            showStatus
          />
        )}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const renderTabBar = props => (
    <TabBar
      {...props}
      inactiveColor={colors.black}
      activeColor={colors.darkYellow}
      style={{ backgroundColor: colors.white }}
    />
  );

  return (
    <>
      <LoadingComponent loading={loading} />
      <TabView
        renderTabBar={renderTabBar}
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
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
