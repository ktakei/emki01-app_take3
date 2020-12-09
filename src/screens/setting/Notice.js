import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import styles from '../../styles/setting/notice';

const fakeData = [
  {
    id: 1,
    title: '機種変更の際の注意点 1',
    time: '2020年11月23日　午前　10：04',
    active: 0,
  },
  {
    id: 2,
    title: '機種変更の際の注意点 2',
    time: '2020年11月24日　午前　13：14',
    active: 0,
  },
  {
    id: 3,
    title: '機種変更の際の注意点 3',
    time: '2020年11月25日　午前　15：24',
    active: 1,
  },
  {
    id: 4,
    title: '機種変更の際の注意点 4',
    time: '2020年11月26日　午前　17：34',
    active: 0,
  },
  {
    id: 5,
    title: '機種変更の際の注意点 5',
    time: '2020年11月27日　午前　19：44',
    active: 1,
  },
  {
    id: 6,
    title: '機種変更の際の注意点 6',
    time: '2020年11月28日　午前　21：54',
    active: 1,
  },
]

export default function Notice({ navigation}) {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <ScrollView>
        {fakeData.map((item) => (
          <TouchableOpacity
            style={styles.container}
            onPress={() => navigation.navigate('NoticeDetail')}
            activeOpacity={0.6}
          >
            <View>
              <Text style={[styles.textTitle, { fontWeight: item.active === 0 ? 'bold' : '' }]}>
                {item.title}
              </Text>
            </View>
            <View style={styles.marginTop_10}>
              <Text style={styles.textTime}>
                {item.time}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
}
