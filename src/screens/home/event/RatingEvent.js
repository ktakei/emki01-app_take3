import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  FlatList,
  StatusBar,
  Keyboard,
  RefreshControl, ActivityIndicator,
} from 'react-native';
import ViewMoreText from 'react-native-view-more-text';
import moment from 'moment';
import StarRating from 'react-native-star-rating';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../../../styles/colors';
import i18n from '../../../translations';
import InputText from '../../../components/TextInput';
import styles from '../../../styles/home/ratingEvent';
import renderEmptyComponent from '../../../components/renderEmptyComponent';

const listEventService = require('../../../repositories/remote/service/event');

function RatingEvent ({ route }) {
  let onEndReachedCalledDuringMomentum = true;
  const [loading, setLoading] = useState(false);
  const [starCount, setStarCount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [comment, setComment] = useState("");
  const [dataCommentsEvent, setDataCommentsEvent] = useState([]);
  const [nameEvent, setNameEvent] = useState("");
  const [averageRate, setAverageRate] = useState(0);
  const [canSubmit, setCanSubmit] = useState(false);
  const [page, setPage] = useState(1);
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [refreshing] = useState(false);

  const renderViewMore = (onPress) => (
    <>
      <Text onPress={onPress} style={styles.texViewMoreLess}>
        {i18n.t('rateEvent.viewMore')}
      </Text>
    </>
  )

  const renderViewLess = (onPress) => (
    <>
      <Text onPress={onPress} style={styles.texViewMoreLess}>
        {i18n.t('rateEvent.viewLess')}
      </Text>
    </>
  )

  const onStarRatingPress = (rating) => {
    setStarCount(rating)
  }

  useEffect(() => {
    getCommentsEvent().then(data => {
      setDataCommentsEvent(data.comments.data);
      setNameEvent(data.event.name);
      setAverageRate(data.event.star);
    });
  }, [route.params.idEvent]);

  useEffect(() => {
    if (starCount === 0 || comment === "") {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [starCount, comment]);

  async function getCommentsEvent (currentPage = 1) {
    await setLoading(true);

    try {
      const res = await listEventService.listCommentEvent(route.params.idEvent, {page: currentPage});

      if (res.data.comments.current_page === res.data.comments.last_page) {
        setCanLoadMore(false);
      }
      return res.data;
    } catch (e) {
      return [];
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setStarCount(0);
    setComment("");
  }, [modalVisible]);

  const onLoadMore = async () => {
    if (canLoadMore) {
      const newEvents = await getCommentsEvent(page + 1);
      setDataCommentsEvent([...dataCommentsEvent, ...newEvents.comments.data]);
      setPage(oldPage => oldPage + 1);
    }
  };

  const onRefresh = async () => {
    setPage(1);
    setCanLoadMore(true);
    const newEvents = await getCommentsEvent(1);
    setDataCommentsEvent(newEvents.comments.data);
  };

  const submitComment = async () => {
    const data = {
      id : route.params.idEvent,
      star : starCount,
      comment
    }
    await setLoading(true);
    const res = await listEventService.addCommentEvent(data);

    if (res.status === 200){
      setCanLoadMore(true);
      setPage(1);
      getCommentsEvent().then(item => {
        setDataCommentsEvent(item.comments.data);
        setNameEvent(item.event.name);
        setAverageRate(item.event.star);
      });
      setModalVisible(false);
      setLoading(false);
    } else {
      setModalVisible(true);
      setLoading(false);
    }
  }

  const renderComments = (value) => (
    <>
      <View style={styles.container}>
        <View style={styles.viewNameEvent}>
          <Text style={styles.textTitle}>
            {nameEvent}
          </Text>
          <Text style={styles.textTime}>
            {moment(value.item.created_at).format('YYYY-MM-DD')}
          </Text>
        </View>
        <View style={styles.col_1_row}>
          <View style={styles.col_3}>
            <StarRating
              disabled
              maxStars={5}
              rating={value.item.star}
              fullStarColor={colors.darkYellow}
              halfStarColor={colors.darkYellow}
              starSize={20}
              emptyStarColor={colors.darkYellow}
            />
          </View>
          <View style={styles.col_7} />
        </View>
        <ViewMoreText
          numberOfLines={3}
          renderViewMore={renderViewMore}
          renderViewLess={renderViewLess}
          textStyle={styles.viewComment}
        >
          <Text>
            {value.item.comment}
          </Text>
        </ViewMoreText>
      </View>
    </>
  )

  return (
    <>
      <StatusBar barStyle="dark-content" />

      <View style={styles.col_1_column}>
        <View style={styles.wrapperRate}>
          <Text>{i18n.t('rateEvent.averageRate')}: </Text>
          <StarRating
            disabled
            rating={averageRate}
            maxStars={5}
            fullStarColor={colors.darkYellow}
            halfStarColor={colors.darkYellow}
            starSize={25}
            emptyStarColor={colors.darkYellow}
          />
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={dataCommentsEvent}
          renderItem={renderComments}
          keyExtractor={(item, index) => item.id.toString()}
          ListEmptyComponent={renderEmptyComponent}
          onEndReached={() => {
            if (!onEndReachedCalledDuringMomentum) {
              onLoadMore();
              onEndReachedCalledDuringMomentum = true;
            }
          }}
          onMomentumScrollBegin={() => {
            onEndReachedCalledDuringMomentum = false;
          }}
          ListFooterComponent={() =>
            loading && <ActivityIndicator style={{paddingVertical: 20}} />
          }
          onEndReachedThreshold={0.3}
          refreshControl={(
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => onRefresh()}
            />
          )}
        />
      </View>

      <View style={styles.wrapperButton}>
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.buttonComment}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons
            name='ios-pencil-outline'
            size={15}
          />
          <Text>{i18n.t('rateEvent.toComment')}</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="none"
        transparent
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
        }}
      >
        <TouchableOpacity
          style={styles.col_1}
          activeOpacity={1}
          onPress={() => Keyboard.dismiss()}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>{i18n.t('rateEvent.evaluation')}</Text>
              <View style={styles.modalRaking}>
                <StarRating
                  activeOpacity={0.8}
                  disabled={false}
                  maxStars={5}
                  rating={starCount}
                  selectedStar={(rating) => onStarRatingPress(rating)}
                  fullStarColor={colors.darkYellow}
                  halfStarColor={colors.darkYellow}
                  starSize={25}
                />
              </View>

              <InputText
                style={styles.styleInput}
                underlineColorAndroid="transparent"
                numberOfLines={10}
                multiline
                height={90}
                textAlignVertical="top"
                placeholder={i18n.t('rateEvent.comment')}
                placeholderTextColor={colors.colorDisabled}
                value={comment}
                onChangeText={(text) => setComment(text)}
              />

              <View style={styles.buttonModal}>
                <TouchableOpacity
                  style={{ ...styles.closeButton, backgroundColor: 'red' }}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.textStyle}>{i18n.t('common.cancel')}</Text>
                </TouchableOpacity>
                {canSubmit ? (
                  <TouchableOpacity
                    style={{ ...styles.closeButton, marginLeft: 10, backgroundColor: colors.colorDisabled  }}
                    disabled={canSubmit}
                  >
                    <Text style={styles.textStyle}>Ok</Text>
                  </TouchableOpacity>
                ): (
                  <TouchableOpacity
                    style={{ ...styles.closeButton, marginLeft: 10  }}
                    onPress={() => submitComment()}
                  >
                    <Text style={styles.textStyle}>Ok</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

export default RatingEvent;
