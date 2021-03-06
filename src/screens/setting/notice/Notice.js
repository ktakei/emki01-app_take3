import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import {Badge} from 'react-native-paper';
import AsyncStorage from '@react-native-community/async-storage';
import styles from '../../../styles/setting/notice';
import { detail, getListNoticeAdmin } from '../../../repositories/remote/service/notice';
import { colors } from '../../../styles';
import renderEmptyComponent from '../../../components/renderEmptyComponent';

export default function Notice({ route, navigation}) {
  let onEndReachedCalledDuringMomentum = true;
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [refreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      checkReload();

      async function checkReload() {
        const notifyToReload = await AsyncStorage.getItem('readNotify');
        if (notifyToReload && notifications.length > 0) {
          const updateNotifyIndex = notifications.findIndex(item => item.id.toString() === notifyToReload);
          if (updateNotifyIndex >= 0) {
            setNotifications([
              ...notifications.slice(0, updateNotifyIndex),
              {
                ...notifications[updateNotifyIndex],
                isRead: true,
              },
              ...notifications.slice(updateNotifyIndex + 1)
            ]);
          }
          await AsyncStorage.removeItem('readNotify');
        }
      }
    }, [notifications])
  );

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

  useEffect(() => {
    getNotifications().then(data => setNotifications(data));
  }, []);

  const getNotifications = async (currentPage = 1) => {
    await setLoading(true);
    try {
      const response = await getListNoticeAdmin({page: currentPage});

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
      const newNotifications = await getNotifications(page + 1);
      setNotifications([...notifications, ...newNotifications]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newNotifications = await getNotifications(1);
    setNotifications(newNotifications);
  };

  const formatDate = (time) => {
    moment.locale( 'ja');
    return moment(time, 'YYYY/MM/DD HH:mm').format('YYYY/MM/DD HH:mm');
  }

  const ItemNotice = ({ notice } ) => (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('NoticeDetail', {id: notice.id})}
      activeOpacity={0.6}
    >
      <View style={styles.col_5}>
        <View>
          <Text style={[styles.textTitle]} numberOfLines={1}>
            {notice.title}
          </Text>
        </View>
        <View>
          <Text style={styles.content} numberOfLines={1}>
            {notice.content}
          </Text>
        </View>
      </View>
      <View>
        <View>
          <Text style={styles.textTitle}>
            {formatDate(notice.push_at)}
          </Text>
        </View>
        {!notice.isRead && (
          <View style={styles.unreadBadge}>
            <Badge size={18} style={{backgroundColor: colors.danger, fontWeight: 'bold'}}>
              N
            </Badge>
          </View>
        )}
      </View>
    </TouchableOpacity>
  )

  return (
    <View style={{backgroundColor: colors.white, minHeight: '100%'}}>
      <FlatList
        contentContainerStyle={{paddingBottom: 30}}
        data={notifications}
        renderItem={({ item }) => (
          <ItemNotice notice={item} />
        )}
        keyExtractor={item => item.id.toString()}
        onEndReachedThreshold={0.3}
        onEndReached={() => {
          if (!onEndReachedCalledDuringMomentum) {
            onLoadMore();
            onEndReachedCalledDuringMomentum = true;
          }
        }}
        ListEmptyComponent={renderEmptyComponent}
        onMomentumScrollBegin={() => {
          onEndReachedCalledDuringMomentum = false;
        }}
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
    </View>
  );
}
