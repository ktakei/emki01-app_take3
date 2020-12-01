import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../styles';

export default function Event({ event, navigation }) {

  return (
    <View style={{padding: 10}}>
      <Card onPress={() => navigation.navigate('DetailEvent')}>
        <Card.Content style={styles.cardContainer}>
          <View style={{flex: 1}}>
            <Image
              source={{ uri: event.image }}
              style={{height: 100}}
            />
          </View>
          <View style={styles.contentContainer}>
            <View>
              <Text numberOfLines={1} style={{fontWeight: 'bold'}}>
                {event.name}
              </Text>
              <Text numberOfLines={1} style={{paddingVertical: 10}}>
                {event.address}
              </Text>
            </View>
            <View style={styles.bottomContent}>
              <Text numberOfLines={1} style={styles.date}>
                {event.start_date} ~ {event.end_date}
              </Text>
              <TouchableOpacity
                onPress={() => {}}
                hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
              >
                <Icon
                  name={event.isFavourite ? 'heart' : 'heart-outline'}
                  size={25}
                  color={colors.darkYellow}
                />
              </TouchableOpacity>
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
  contentContainer: {
    flex: 2,
    padding: 10,
    justifyContent: 'space-between',
  },
  bottomContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontSize: 11,
    alignSelf: 'flex-end',
  },
});
