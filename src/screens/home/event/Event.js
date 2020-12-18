import React  from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles';
import DefaultEvent from '../../../../assets/images/events/default_events.jpg';

export default function Event ({event, navigation, canRemove, hideIcon, onTapHeart, onRemove}) {

  return (
    <View style={{padding: 10}}>
      <Card onPress={() => navigation.navigate('DetailEvent', event.id)}>
        <Card.Content style={styles.cardContainer}>
          <View style={{flex: 1}}>
            <Image
              source={event.images.length > 0 ? {uri: event.images[0]} : DefaultEvent}
              style={styles.image}
            />
          </View>
          <View style={styles.contentContainer}>
            <View>
              <View style={styles.topContent}>
                <Text numberOfLines={1} style={{flex: 1, fontWeight: 'bold'}}>
                  {event.name}
                </Text>
                {!hideIcon && (
                  <TouchableOpacity
                    onPress={canRemove ? onRemove : onTapHeart}
                    hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                  >
                    {canRemove ? (
                      <Ionicons
                        name="ios-trash-outline"
                        size={22}
                        color={colors.darkYellow}
                      />
                    ): (
                      <Icon
                        name={event.isFavourite ? 'heart' : 'heart-outline'}
                        size={25}
                        color={colors.darkYellow}
                      />
                    )}
                  </TouchableOpacity>
                )}
              </View>
              <Text numberOfLines={1} style={{paddingVertical: 10}}>
                {event.address}
              </Text>
            </View>
            <View style={styles.bottomContent}>
              <Text numberOfLines={1} style={styles.date}>
                {event.start_date} ~ {event.end_date}
              </Text>
            </View>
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
    padding: 10,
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
  },
  date: {
    flex: 1,
    fontSize: 11,
    alignSelf: 'flex-end',
  },
});
