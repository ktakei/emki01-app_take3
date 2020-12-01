import React, { useEffect, useState } from 'react';
import {
  FlatList,
} from 'react-native';
import { Searchbar } from 'react-native-paper';
import { VerticalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import Event from './event/Event';
import i18n from '../../translations';

const fakeEvents = [
  {
    name: '健康づくりプレゼ健康づくりプレゼ健康づくりプレゼ',
    address: '東京都中野区沼袋1-1-1 東京都中野区沼袋1-1-1',
    image: 'https://picsum.photos/700',
    start_date: '2020/11/17 06:00',
    end_date: '2020/11/17 21:00',
    isFavourite: false,
  },
  {
    name: '健康づくりプレゼ健康づくりプレゼ健康づくりプレゼ',
    address: '東京都中野区沼袋1-1-1 東京都中野区沼袋1-1-1',
    image: 'https://picsum.photos/700',
    start_date: '2020/11/17 06:00',
    end_date: '2020/11/17 21:00',
    isFavourite: true,
  },
  {
    name: '健康づくりプレゼ健康づくりプレゼ健康づくりプレゼ',
    address: '東京都中野区沼袋1-1-1 東京都中野区沼袋1-1-1',
    image: 'https://picsum.photos/700',
    start_date: '2020/11/17 06:00',
    end_date: '2020/11/17 21:00',
    isFavourite: true,
  },
  {
    name: '健康づくりプレゼ健康づくりプレゼ健康づくりプレゼ',
    address: '東京都中野区沼袋1-1-1 東京都中野区沼袋1-1-1',
    image: 'https://picsum.photos/700',
    start_date: '2020/11/17 06:00',
    end_date: '2020/11/17 21:00',
    isFavourite: false,
  },
];

function HomePage({ navigation }) {
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const onChangeSearch = query => setSearchQuery(query);

  useEffect(() => {
    setEvents(fakeEvents);
  }, []);

  return (
    <>
      <VerticalContainer>
        <Searchbar
          onChangeText={onChangeSearch}
          selectionColor={colors.darkYellow}
          value={searchQuery}
          placeholder={i18n.t('common.search')}
        />
        <FlatList
          data={events}
          renderItem={(data) => (
            <Event
              event={data.item}
              navigation={navigation}
            />
          )}
          keyExtractor={() => Math.random().toString()}
          onEndReachedThreshold={0.3}
          onEndReached={() => console.log(1)}
        />
      </VerticalContainer>
    </>
  );
}

export default HomePage;
