import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { SceneMap, TabView } from 'react-native-tab-view';
import colors from '../../../styles/colors';
import { bookingList } from '../../../repositories/remote/service/event';
import Event from './Event';
import LoadingComponent from '../../../components/LoadingComponent';
import i18n from '../../../translations';
import renderEmptyComponent from '../../../components/renderEmptyComponent';
import { VerticalContainer } from '../../../styles/styledComponent';
import { TabBar } from '../../../components/TabBar';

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
        ListEmptyComponent={renderEmptyComponent}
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
        ListEmptyComponent={renderEmptyComponent}
      />
    </View>
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const renderTabBar = props => (
    <TabBar
      routes={routes}
      setIndex={setIndex}
      currentIndex={index}
    />
  );

  return (
    <VerticalContainer backgroundColor={colors.lightYellow}>
      <LoadingComponent loading={loading} />
      <TabView
        renderTabBar={renderTabBar}
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
      />
    </VerticalContainer>
  );
}

