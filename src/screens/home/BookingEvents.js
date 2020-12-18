import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { VerticalContainer } from '../../styles/styledComponent';
import LoadingComponent from '../../components/LoadingComponent';
import { colors } from '../../styles';
import Event from './event/Event';
import { bookingList } from '../../repositories/remote/service/event';

export default function BookingEvents({navigation}) {
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'first', title: '未決済' },
    { key: 'second', title: '決済済' },
  ]);

  useEffect(() => {
    getBookingEvent();

    async function getBookingEvent() {
      await setLoading(true);
      const bookingEvents = await bookingList();
      setEvents(bookingEvents.data);
      setLoading(false);
    }
  }, []);

  const FirstRoute = () => (
    <View style={{ flex: 1 }}>
      <FlatList
        data={events.filter(item => item?.pivot?.pay === 0)}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
          />
        )}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );

  const SecondRoute = () => (
    <View style={{ flex: 1 }}>
      <FlatList
        data={events.filter(item => item?.pivot?.pay === 1)}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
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
    <VerticalContainer>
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
