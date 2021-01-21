import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Badge } from 'react-native-paper';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { colors } from '../../styles';

export default function ChatItem({data}) {
  const navigation = useNavigation();

  return (
    <Card
      onPress={() => {
        if (data?.disabled) return;
        navigation.navigate('ChatMessage', { data });
      }}
    >
      <Card.Content style={[styles.cardContainer, { backgroundColor: data?.disabled && colors.grey } ]}>
        <View style={styles.contentContainer}>
          <View>
            <View style={styles.row}>
              <Text numberOfLines={1} style={styles.title}>
                {data.title}
              </Text>
              <View>
                <Text style={styles.time} numberOfLines={1}>
                  {moment(-1 * data.lastMessageAt).fromNow()}
                </Text>
              </View>
            </View>
            <View style={styles.row}>
              {data.lastMessage ? (
                <Text numberOfLines={1} style={{paddingVertical: 10}}>
                  {data.lastMessage}
                </Text>
              ): (
                <EvilIcons
                  name="image"
                  size={35}
                />
              )}
              <View>
                {data.unread && <Badge size={10} style={{backgroundColor: colors.darkYellow}} />}
              </View>
            </View>
          </View>
        </View>
      </Card.Content>
    </Card>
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
    padding: 15,
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontWeight: 'bold',
    fontSize: 15,
  },
  time: {
    fontSize: 12
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
