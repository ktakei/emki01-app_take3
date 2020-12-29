import React, { useEffect, useState } from 'react';
import { Text, ScrollView } from 'react-native';
import AsyncStorage from "@react-native-community/async-storage";
import styles from '../../../styles/setting/noticeDetail';
import { detail } from '../../../repositories/remote/service/notice';
import LoadingComponent from '../../../components/LoadingComponent';

export default function NoticeEventDetail ({ route }) {
  const [loading, setLoading] = useState(true);
  const [notify, setNotify] = useState(null);

  useEffect(() => {
    getDetail();

    async function getDetail() {
      if (route.params.id) {
        setLoading(true);
        const res = await detail(route.params.id);
        if (res.status === 200) {
          setNotify(res.data);
        }
        setLoading(false);
        await AsyncStorage.setItem('readNotify', route.params.id.toString());
        await AsyncStorage.setItem('shouldReCountNotify', JSON.stringify(true));
      }
    }
  }, []);

  return (
    <>
      <LoadingComponent loading={loading} />
      <ScrollView style={styles.container}>
        <Text style={styles.textTitle}>
          {notify?.title}
        </Text>
        <Text style={styles.textContent}>
          {notify?.content}
        </Text>
      </ScrollView>
    </>
  );
}
