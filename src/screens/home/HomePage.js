import React, { useState, useCallback, useEffect, useLayoutEffect } from 'react';
import { FlatList, Text, RefreshControl, TouchableOpacity, View, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { Badge } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import messaging from '@react-native-firebase/messaging';
import { VerticalContainer } from '../../styles/styledComponent';
import Event from './event/Event';
import { getList, addFavourite, removeFavourite } from '../../repositories/remote/service/event';
import { colors } from '../../styles';
import i18n from "../../translations";
import { unreadCount } from '../../repositories/remote/service/notice';
import renderEmptyComponent from '../../components/renderEmptyComponent';

function HomePage ({navigation}) {
  let onEndReachedCalledDuringMomentum = true;
  const [loading, setLoading] = useState(false);
  const [refreshing] = useState(false);
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [notice, setNotice] = useState(0);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={stylesItem.row}>
          <View style={stylesItem.marginRight_10}>
            <TouchableOpacity
              style={{marginLeft: 15}}
              onPress={() => navigation.navigate('NoticeEvent')}
            >
              <Ionicons name="ios-notifications-outline" size={27} color={colors.white} />
            </TouchableOpacity>
            {notice > 0 && <Badge size={20} style={stylesItem.badge}>{notice}</Badge>}
          </View>
          <TouchableOpacity
            style={stylesItem.marginRight_10}
            onPress={() => navigation.navigate('SearchEvent')}
          >
            <Feather name="search" size={27} color={colors.white} />
          </TouchableOpacity>
        </View>
      ),
      headerLeft: () => (
        <Text style={stylesItem.leftHeader}>{i18n.t('tab.home')}</Text>
      ),
      headerTitle: () => {}
    })
  }, [navigation, notice]);

  useFocusEffect(
    useCallback(() => {
      checkReload();

      async function checkReload() {
        const shouldReload = JSON.parse(await AsyncStorage.getItem('shouldReloadListEvent'));
        if (shouldReload) {
          getEvents().then(data => {
            setEvents(data);
          });
          unreadCount().then(res => {
            if (res.status === 200) {
              setNotice(res.data.count);
            }
          });
          await AsyncStorage.setItem('shouldReloadListEvent', JSON.stringify(false));
        }
      }
    }, [])
  );

  useEffect(() => {
    navigation.addListener('focus', () => {
      getEvents().then(data => {
        setEvents(data);
      });
    })
  }, []);

  useEffect(() => {
    messaging().onMessage(async remoteMessage => {
      setNotice(notice + 1);
      console.log('Notify handled in the foreground!', remoteMessage);
    });
  }, [notice]);

  useEffect(() => {
    unreadCount().then(res => {
      if (res.status === 200) {
        setNotice(res.data.count);
      }
    });
    navigation.addListener('focus', () => {
      setCanLoadMore(true);
      setPage(1);
      unreadCount().then(res => {
        if (res.status === 200) {
          setNotice(res.data.count);
        }
      });
    })
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkReCount();

      async function checkReCount() {
        const shouldRecount = JSON.parse(await AsyncStorage.getItem('shouldReCountNotify'));
        if (shouldRecount) {
          unreadCount().then(res => {
            if (res.status === 200) {
              setNotice(res.data.count);
            }
          });
          await AsyncStorage.setItem('shouldReCountNotify', JSON.stringify(false));
        }
      }
    }, [])
  );

  const getEvents = async (currentPage = 1, searchText = '') => {
    await setLoading(true);
    try {
      const response = await getList({page: currentPage, search_text: searchText});

      if (response.data.current_page === response.data.last_page) {
        setCanLoadMore(false);
      }

      return response.data.data;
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

  const onTapHeart = async item => {
    await setLoading(true);
    try {
      const data = {events: [item.id]};
      const response = item.isFavourite ? await removeFavourite(data) : await addFavourite(data);
      if (response.status === 200) {
        const index = events.findIndex(event => event.id === item.id);
        const copyEvents = [...events];
        copyEvents[index] = { ...item, isFavourite: !item.isFavourite };
        setEvents(copyEvents);
      }
    } catch (e) {
      console.log(e);
    } finally {
      await setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity
        style={stylesItem.searchIcon}
        onPress={() => navigation.navigate('SearchEvent')}
      >
        <Feather name="search" size={30} color={colors.white} />
      </TouchableOpacity>
      <View style={{backgroundColor: colors.yellowColor}}>
        <ScrollView horizontal>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("FavouriteEvents");
            }}
          >
            <Text>{i18n.t('setting.eventFavourite')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("ListSeenEvents");
            }}
          >
            <Text>{i18n.t('setting.seenEvents')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("ListRankingEvent");
            }}
          >
            <Text>{i18n.t("home.ranking")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("BookingEvents");
            }}
          >
            <Text>{i18n.t("bookingEvents.title")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("ListCheckinCheckout");
            }}
          >
            <Text>{i18n.t('home.listCheckinCheckout')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={stylesItem.menuItem}
            onPress={() => {
              navigation.navigate("CancelEvent");
            }}
          >
            <Text>{i18n.t('home.cancelEvent')}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <VerticalContainer>
        <FlatList
          data={events}
          style={stylesItem.listEvent}
          renderItem={({item}) => (
            <Event
              event={item}
              navigation={navigation}
              onTapHeart={() => onTapHeart(item)}
            />
          )}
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
          ListEmptyComponent={renderEmptyComponent}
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
      </VerticalContainer>
    </>
  );
}

const stylesItem = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  marginRight_10: {
    marginRight: 10,
  },
  menuItem: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: colors.white,
    margin: 5,
    borderRadius: 15,
    marginBottom: 20,
  },
  badge: {
    color: colors.white,
    fontWeight: 'bold',
    position: 'absolute',
    right: -8,
    top: -5,
  },
  leftHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 15,
    color: colors.white,
  },
  searchIcon: {
    height: 60,
    width: 60,
    position: 'absolute',
    zIndex: 2,
    right: 10,
    bottom: 10,
    backgroundColor: colors.yellowColor,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 60,
  },
  listEvent: {
    paddingTop: 15,
    backgroundColor: colors.lightYellow,
  }
});

export default HomePage;
