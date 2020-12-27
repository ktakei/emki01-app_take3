import React, { useLayoutEffect, useState, useCallback, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { GiftedChat, Send, Bubble, Time } from 'react-native-gifted-chat';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Feather from 'react-native-vector-icons/Feather';
import database from '@react-native-firebase/database';
import "dayjs/locale/ja";
import { useSelector } from 'react-redux';
import { colors } from '../../styles';

export default function ChatMessage({ route, navigation }) {
  const [messages, setMessages] = useState([]);
  const channelData = route.params.data;
  const user = useSelector((state) => state.authReducer.user);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: route?.params?.data?.title || '',
    });
  }, []);

  useEffect(() => {
    const onValueChange = database()
      .ref(`messages/${channelData.channelKey}`)
      .limitToFirst(1000)
      .on('value', snapshot => {
        const messagesData = [];
        snapshot.forEach(item => {
          messagesData.push(item.val());
        });
        setMessages(messagesData);
      })

    return () => {
      database()
        .ref(`messages/${channelData.channelKey}`)
        .off('value', onValueChange);
    }
  }, []);

  const onSend = useCallback(async (newMessages) => {
    const newMessage = {...newMessages[0], createdAt: database.ServerValue.TIMESTAMP};
    const newMessageRef = database()
      .ref(`messages/${channelData.channelKey}`)
      .push();
    await newMessageRef.set(newMessage);
    const createdAt = (await newMessageRef.child('createdAt').once('value')).val();

    database()
      .ref(`users/${user.id}/${channelData.targetUser}`)
      .update({lastMessage: newMessage.text, lastMessageAt: -createdAt})
      .then(() => {});
    database()
      .ref(`users/${channelData.targetUser}/${user.id}`)
      .update({lastMessage: newMessage.text, lastMessageAt: -createdAt, unread: true})
      .then(() => {});
  }, []);

  return (
    <View style={styles.container}>
      <GiftedChat
        placeholder="Aa"
        locale="ja"
        inverted={false}
        messages={messages}
        renderAvatar={null}
        onSend={newMessages => onSend(newMessages)}
        user={{
          _id: 38,
        }}
        minInputToolbarHeight={55}
        minComposerHeight={40}
        maxInputLength={1000}
        textInputStyle={styles.input}
        renderActions={() => (
          <View style={styles.selectMedia}>
            <TouchableOpacity
              onPress={() => {
              }}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            >
              <EvilIcons
                name="image"
                size={35}
                color={colors.darkYellow}
              />
            </TouchableOpacity>
          </View>
        )}
        renderSend={props => (
          <Send
            {...props}
            containerStyle={styles.sendBtn}
          >
            <Feather
              name="send"
              size={25}
              color={colors.darkYellow}
            />
          </Send>
        )}
        renderBubble={props => (
          <Bubble
            {...props}
            textStyle={{
              right: {
                color: colors.black,
              },
              left: {
                color: colors.black,
              },
            }}
            wrapperStyle={{
              left: {
                backgroundColor: colors.aquamarineBlue,
              },
              right: {
                backgroundColor: colors.yellow,
              },
            }}
          />
        )}
        renderTime={props => (
          <Time
            {...props}
            timeTextStyle={{
              left: {
                color: colors.black
              },
              right: {
                color: colors.black
              }
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  input: {
    borderWidth: 0.5,
    borderRadius: 30,
    borderColor: colors.grey,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 8,
    marginRight: 10,
    lineHeight: 20,
  },
  selectMedia: {
    alignSelf: 'center',
    paddingLeft: 10,
  },
  sendBtn: {
    justifyContent: 'center',
    paddingRight: 10,
    alignSelf: 'center',
  },
});
