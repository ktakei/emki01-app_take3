import React  from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import { SvgUri } from 'react-native-svg';
import { colors } from '../../../styles';
import DefaultEvent from '../../../../assets/images/events/default_events.jpg';
import i18n from '../../../translations';
import HomeDarkIcon from '../../../../assets/images/tabbar/home-dark.svg';
import TagEventIcon from '../../../../assets/images/tabbar/tag-event.svg'

export default function Event ({event, navigation, canRemove, hideIcon, onTapHeart, onRemove, showStatus, showSeenDate, disableTag}) {

  return (
    <View style={{marginBottom: 15}}>
      <Card onPress={() => navigation.navigate('DetailEvent', {id: event.id})}>
        {!hideIcon && (
          <TouchableOpacity
            onPress={canRemove ? onRemove : onTapHeart}
            hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
            style={styles.heartIcon}
          >
            {canRemove ? (
              <Ionicons
                name="ios-trash-outline"
                size={22}
                color={colors.darkYellow}
              />
            ) : (
              <Icon
                name={event.isFavourite ? 'heart' : 'heart-outline'}
                size={25}
                color={event.isFavourite ? colors.red : colors.labelColorGrey}
              />
            )}
          </TouchableOpacity>
        )}
        {!disableTag && event.myBooking?.pivot?.status === 1 && (
          <>
            <View style={styles.tagContainer}>
              <SvgUri
                width="100"
                height="31"
                uri={Image.resolveAssetSource(TagEventIcon).uri}
              />
            </View>
            <Text style={styles.tagText}>{i18n.t("searchEvent.reserved")}</Text>
          </>
        )}
        <Card.Cover source={event.images.length > 0 ? {uri: event.images[0]} : DefaultEvent} style={{height: Dimensions.get('window').width * 0.32}} />
        <Card.Title title={event.name} />
        <Card.Content style={styles.cardContainer}>
          <View style={styles.contentContainer}>
            <View style={styles.bottomContent}>
              <View style={styles.dateContainer}>
                <View style={styles.dateIcon}>
                  <SvgUri
                    width="100%"
                    height="80%"
                    uri={Image.resolveAssetSource(HomeDarkIcon).uri}
                  />
                </View>
                <Text numberOfLines={1} style={styles.date}>
                  {event.start_date}
                </Text>
              </View>
              <Text numberOfLines={1} style={styles.address}>
                {event.address}
              </Text>
            </View>
            {showSeenDate && (
              <View style={styles.seenDate}>
                <Icon
                  name="eye-outline"
                  size={20}
                  color={colors.orange}
                />
                <Text numberOfLines={1} style={[styles.date, {alignSelf: 'center', paddingLeft: 5}]}>
                  {moment(event.pivot.updated_at).format('YYYY/MM/DD')}
                </Text>
              </View>
            )}
            {showStatus && event.pivot?.pay === 0 && (
              <View style={[styles.bottomContent, styles.marginTop_5]}>
                <Text numberOfLines={1} style={styles.date}>
                  ・{i18n.t("searchEvent.status")}： {event.pivot?.status === 0 ? i18n.t("searchEvent.underReservation") : (
                    event.pivot?.status === 1 ? i18n.t("searchEvent.reserved") : i18n.t("searchEvent.admitSuspension"))}
                </Text>
              </View>
            )}
          </View>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  image: {
    height: 100,
    width: '100%',
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  contentContainer: {
    flex: 2,
    justifyContent: 'space-between',
  },
  topContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
  },
  date: {
    fontSize: 16,
    alignSelf: 'flex-end',
    color: colors.orange,
    marginRight: 20,
  },
  marginTop_5: {
    marginTop: 5,
  },
  seenDate: {
    flexDirection: 'row',
    paddingTop: 5,
    paddingLeft: 16
  },
  heartIcon: {
    backgroundColor: colors.white,
    position: 'absolute',
    zIndex: 2,
    right: 15,
    top: 15,
    padding: 8,
    borderRadius: 20
  },
  tagContainer: {
    position: 'absolute',
    zIndex: 2,
    left: 0,
    top: 18
  },
  tagText: {
    position: 'absolute',
    zIndex: 2,
    left: 15,
    top: 25,
    color: colors.white
  },
  dateContainer: {
    flex: 6,
    flexDirection: 'row',
  },
  dateIcon: {
    width: 20,
    justifyContent: 'center',
    marginRight: 5
  },
  address: {
    flex: 4,
    color: '#878787',
    textAlign: 'right'
  }
});
