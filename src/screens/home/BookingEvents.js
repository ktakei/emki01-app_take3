import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { TabView, SceneMap } from 'react-native-tab-view';
import AsyncStorage from '@react-native-community/async-storage';
import { VerticalContainer } from '../../styles/styledComponent';
import LoadingComponent from '../../components/LoadingComponent';
import { colors } from '../../styles';
import Event from './event/Event';
import { bookingList } from '../../repositories/remote/service/event';
import { detail } from '../../repositories/remote/service/notice';
import renderEmptyComponent from '../../components/renderEmptyComponent';
import { TabBar } from '../../components/TabBar';

export default function BookingEvents({ route, navigation }) {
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

  useEffect(() => {
    getDetail();

    async function getDetail() {
      if (route.params.id) {
        setLoading(true);
        await detail(route.params.id);
        setLoading(false);
        await AsyncStorage.setItem('readNotify', route.params.id.toString());
        await AsyncStorage.setItem('shouldReCountNotify', JSON.stringify(true));
      }
    }
  }, []);

  const FirstRoute = () => (
    <View style={{ flex: 1 }}>
      <FlatList
        data={events?.data?.filter(item => item?.pivot?.pay === 0)}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
            showStatus
            disableTag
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
        data={events?.data?.filter(item => item?.pivot?.pay === 1)}
        renderItem={({item}) => (
          <Event
            hideIcon
            event={item}
            navigation={navigation}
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
