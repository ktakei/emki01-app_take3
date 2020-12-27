import React, { useLayoutEffect, useState, useCallback, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { GiftedChat, Send, Bubble, Time } from 'react-native-gifted-chat';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-community/async-storage';
import database from '@react-native-firebase/database';
import { colors } from '../../styles';

export default function ChatMessage({ route, navigation }) {
  const [initDataLoaded, setInitDataLoaded] = useState(false);
  const [messages, setMessages] = useState([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: route?.params?.data?.title || '',
    });
  }, []);

  useEffect(() => {
    let user = null;
    let onMessagesChange = null;
    let channel = null;

    if (route?.params?.data?.channelKey) {
      channel = route.params.data
      loadMessages();
    }

    async function loadMessages() {
      user = JSON.parse(await AsyncStorage.getItem('user'));
      await database()
        .ref(`messages/${channel.channelKey}`)
        .orderByChild('createdAt')
        .limitToFirst(100)
        .once('value', snapshot => {
          const messagesData = [];
          snapshot.forEach(item => {
            messagesData.push(item.val());
          });
          setMessages(messagesData);
          setInitDataLoaded(true);
        });

      onMessagesChange = await database()
        .ref(`messages/${channel.channelKey}`)
        .on('child_added', snapshot => {
          if (initDataLoaded) {
            console.log(snapshot);
          }
        });
    }

    return () => {
      if (user && onMessagesChange && channel) {
        database()
          .ref(`messages/${channel.channelKey}`)
          .off('child_added', onMessagesChange)
      }
    }
  }, [route]);

  const onSend = useCallback((newMessages = []) => {
    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessages));
  }, []);

  return (
    <View style={styles.container}>
      <GiftedChat
        placeholder="Aa"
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
