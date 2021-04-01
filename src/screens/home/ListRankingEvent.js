import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import StarRating from 'react-native-star-rating';
import { Avatar } from 'react-native-paper';
import colors from '../../styles/colors';
import renderEmptyComponent from '../../components/renderEmptyComponent';
import IconRankOne from '../../../assets/images/icons/iconRankOne';
import IconRankTwo from '../../../assets/images/icons/iconRankTwo';
import IconRankThree from '../../../assets/images/icons/iconRankThree';
import { listRankingEvent } from '../../repositories/remote/service/event';
import DefaultEvent from '../../../assets/images/events/default_events.jpg';

function ListRankingEvent(props) {
  let onEndReachedCalledDuringMomentum = true;
  const [loading, setLoading] = useState(false);
  const [event, setEvent] = useState([]);
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [refreshing] = useState(false);

  useEffect(() => {
    props.navigation.addListener('focus', () => {
      getRakingEvent().then(data => setEvent(data));
    })
  },[]);

  async function getRakingEvent(currentPage = 1) {
    await setLoading(true);
    try {
      const response = await listRankingEvent({page: currentPage});
      if (response.data.current_page === response.data.last_page) {
        setCanLoadMore(false);
      }
      return response.data.data;
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  }

  const onLoadMore = async () => {
    if (canLoadMore) {
      const newEvent = await getRakingEvent(page + 1);
      setEvent([...event, ...newEvent]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newNotifications = await getRakingEvent(1);
    setEvent(newNotifications);
  };

  const renderEvent = (value) => (
    <TouchableOpacity
      style={styles.container}
      onPress={() => props.navigation.navigate('DetailEvent', {id: value.item.id})}
    >
      <View style={styles.styleImg}>
        {value.index === 0 && (
          <IconRankOne />
        )}
        {value.index === 1 && (
          <IconRankTwo />
        )}
        {value.index === 2 && (
          <IconRankThree />
        )}
        {value.index !== 0 && value.index !== 1 && value.index !== 2 && <Text style={styles.ranking}>{value.index + 1}</Text>}
      </View>
      <View style={styles.styleImg}>
        <Avatar.Image
          size={70}
          source={value.item && value.item.images[0] ? {uri: value.item.images[0]} : DefaultEvent}
        />
      </View>
      <View style={styles.wrapperRaking}>
        <Text style={styles.textTitle} numberOfLines={1}>
          {value.item.name}
        </Text>
        <View style={styles.rakingStyles}>
          <StarRating
            disabled
            maxStars={5}
            rating={value.item.star}
            fullStarColor={colors.yellowColor}
            halfStarColor={colors.yellowColor}
            starSize={20}
            emptyStarColor={colors.yellowColor}
          />
          <Text style={styles.textTime}>
            {value.item.star.toFixed(1)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  return (
    <>
      <FlatList
        style={{backgroundColor: colors.white}}
        showsVerticalScrollIndicator={false}
        data={event}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id.toString()}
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
          loading && <ActivityIndicator style={{ paddingVertical: 20 }} />
        }
        refreshControl={(
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => onRefresh()}
          />
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 0.5,
    borderColor: colors.colorDisabled,
    flexDirection: 'row',
  },

  textTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  textTime: {
    fontSize: 22,
    color: colors.labelColorGrey,
    marginLeft: 10,
  },
  wrapperRaking: {
    flexDirection: 'column',
    flex: 2.5,
    marginLeft: 5,
    justifyContent: 'center',
  },
  rakingStyles: {
    flexDirection: 'row',
    marginTop: 10,
  },
  styleImg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 80,
    width: '100%',
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  ranking: {
    fontSize: 13,
    color: colors.labelColorGrey,
    fontWeight: 'bold',
  }
});

export default ListRankingEvent;


