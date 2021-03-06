import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Bubble, GiftedChat, LoadEarlier, Send, Time, Message, SystemMessage, Day } from 'react-native-gifted-chat';
import { useSelector } from 'react-redux';
import database, { firebase } from '@react-native-firebase/database';
import ImagePicker from 'react-native-image-picker';
import { v4 as uuidV4 } from 'uuid';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SvgUri } from 'react-native-svg';
import i18n from '../../translations';
import 'dayjs/locale/ja';
import { colors } from '../../styles';
import LoadingComponent from '../../components/LoadingComponent';
import configs, { appEnv } from '../../constants/configs';
import { pushNotify } from '../../repositories/remote/service/chat';
import SendIcon from '../../../assets/images/icons/send_icon.svg';
import MediaIcon from '../../../assets/images/icons/media_icon.svg';
import TakePhotoIcon from '../../../assets/images/icons/take_photo_icon.svg';

const authService = require('../../repositories/remote/service/authService');

// const PAGINATE = 1000;

const databaseInstance = appEnv === 'prod' ? firebase.app().database(configs.FIREBASE_PROD_HOST) : database();

export default function ChatMessage({ route, navigation }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [loadEarlier, setLoadEarlier] = useState(false);
  // const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);
  const channelData = route.params.data;
  const user = useSelector((state) => state.authReducer.user);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: route?.params?.data?.title || '',
      headerRight: () => (
        <TouchableOpacity
          style={{paddingRight: 10}}
          onPress={() => {
            Alert.alert(null, i18n.t('chat.confirmReport'),
              [
                {
                  text: i18n.t('common.no'),
                  onPress: () => {},
                  style: "cancel"
                },
                {
                  text: i18n.t('common.yes'),
                  onPress: async () => {
                    databaseInstance
                      .ref(`users/${user.id}/${channelData.targetUser}`)
                      .update({disabled: true})
                      .then(() => {});
                    databaseInstance
                      .ref('/reports')
                      .push({
                        channel: channelData.channelKey,
                        user: user.id,
                        createdAt: databaseInstance.getServerTime(),
                      })
                      .then(() => Alert.alert(
                        null,
                        i18n.t('chat.reportSuccess'),
                        [
                          { text: "OK", onPress: () => navigation.goBack() }
                        ],
                        { cancelable: false }
                        )
                      );
                  }
                }
              ],
              { cancelable: false }
            );
          }}
        >
          <MaterialIcons style={{color: colors.white}} name="report" size={30} />
        </TouchableOpacity>
      ),
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    databaseInstance
      .ref(`messages/${channelData.channelKey}`)
      .orderByKey()
      // .limitToLast(PAGINATE)
      .once('value')
      .then(snapshot => {
        // if (snapshot.numChildren() === PAGINATE) {
        //   setLoadEarlier(true);
        // }
        const messagesData = [];
        snapshot.forEach(item => {
          messagesData.push({ ...item.val(), key: item.key });
        });
        setMessages(messagesData.reverse());
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const onChildAdd = databaseInstance
      .ref(`messages/${channelData.channelKey}`)
      .orderByChild('createdAt')
      .startAt(databaseInstance.getServerTime().getTime())
      .on('child_added', snapshot => {
        const findMessageIndex = messages.findIndex(item => item._id === snapshot.val()._id);
        if (findMessageIndex === -1) {
          setMessages([{ ...snapshot.val(), key: snapshot.key }, ...messages]);

          if (snapshot.val()?.user?.id !== user.id) {
            databaseInstance
              .ref(`users/${user.id}/${channelData.targetUser}`)
              .update({unread: false})
              .then(() => {});
          }
        }
      });

    return () =>
      databaseInstance
        .ref(`messages/${channelData.channelKey}`)
        .off('child_added', onChildAdd);
  }, [messages]);

  useEffect(() => {
    databaseInstance
      .ref(`users/${user.id}/${channelData.targetUser}`)
      .update({unread: false})
      .then(() => {});
  }, []);

  const send = useCallback(async (newMessage) => {
    const newMessageRef = databaseInstance
      .ref(`messages/${channelData.channelKey}`)
      .push();
    await newMessageRef.set(newMessage);
    const createdAt = (await newMessageRef.child('createdAt').once('value')).val();

    databaseInstance
      .ref(`users/${user.id}/${channelData.targetUser}`)
      .update({lastMessage: newMessage.text || null, lastMessageAt: -createdAt, title: channelData.title})
      .then(() => {});
    databaseInstance
      .ref(`users/${channelData.targetUser}/${user.id}`)
      .update({lastMessage: newMessage.text || null, lastMessageAt: -createdAt, unread: true, title: user.name || user.info.representative_name})
      .then(() => {});

    pushNotify({
      target_id: channelData.targetUser,
      title: user.name || user.info.representative_name,
      body: i18n.t('chat.messageNotify'),
      type: "chat",
      data: {
        channelKey: channelData.channelKey
      }
    }).then();
  }, []);

  const onSendText = useCallback(async (newMessages) => {
    const newMessage = {...newMessages[0], createdAt: database.ServerValue.TIMESTAMP};
    await send(newMessage);
  }, []);

  const onSendImage = async response => {
    if (response.uri) {
      setLoading(true);
      const file = {
        name: response.fileName || Math.random().toString(36).substring(7),
        type: response.type,
        uri: response.uri
      }
      const uploadImageRes = await authService.uploadImage({ file });
      if (uploadImageRes.status === 200 && uploadImageRes.url) {
        const newMessage = {
          _id: uuidV4(),
          image: uploadImageRes.url,
          createdAt: database.ServerValue.TIMESTAMP,
          user: {_id: user.id},
        };
        await send(newMessage);
      }
      setLoading(false);
    }
  };

  const onLongPress = (context, message) => {
    if (message.isHidden) return;
    const options = [
      i18n.t('common.delete'),
      i18n.t('common.cancel'),
    ];
    const cancelButtonIndex = options.length - 1;
    context.actionSheet().showActionSheetWithOptions({
      options,
      cancelButtonIndex,
    },
    (buttonIndex) => {
      switch (buttonIndex) {
        case 0:
          databaseInstance.ref(`messages/${channelData.channelKey}/${message.key}`)
            .update({isHidden: true})
            .then(() => {
              databaseInstance
                .ref(`messages/${channelData.channelKey}`)
                .orderByKey()
                // .limitToLast(PAGINATE)
                .once('value')
                .then(snapshot => {
                  // if (snapshot.numChildren() === PAGINATE) {
                  //   setLoadEarlier(true);
                  // }
                  const messagesData = [];
                  snapshot.forEach(item => {
                    messagesData.push({ ...item.val(), key: item.key });
                  });
                  setMessages(messagesData.reverse());
                });
            });
          break;
        default:
          break;
      }
    });
  };

  const renderMessage = props => {
    if (props?.currentMessage?.isHidden) {
      const currentMessage = {...props.currentMessage, image: null, text: i18n.t('chat.messageDeleted')};
      return <Message {...props} currentMessage={currentMessage} />;
    }
    return <Message {...props} />;
  };

  return (
    <View style={styles.container}>
      <LoadingComponent loading={loading} />
      <GiftedChat
        messagesContainerStyle={styles.messageContainer}
        placeholder="Aa"
        locale="ja"
        messages={messages}
        renderAvatar={null}
        onSend={newMessages => onSendText(newMessages)}
        user={{
          _id: user?.id,
        }}
        minInputToolbarHeight={55}
        minComposerHeight={40}
        maxInputLength={1000}
        textInputStyle={styles.input}
        renderDay={props => (
          <Day
            {...props}
            textStyle={{
              color: colors.black,
              fontSize: 14,
              fontWeight: 'normal'
            }}
          />
        )}
        renderSystemMessage={props => (
          <SystemMessage
            {...props}
            textStyle={{
              color: colors.black,
              fontSize: 14,
            }}
          />
        )}
        renderActions={() => (
          <>
            <View style={styles.selectMedia}>
              <TouchableOpacity
                onPress={() => ImagePicker.launchCamera(configs.IMAGE_PICKER_OPTIONS, onSendImage)}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <SvgUri
                  width="25"
                  height="25"
                  uri={Image.resolveAssetSource(TakePhotoIcon).uri}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.selectMedia}>
              <TouchableOpacity
                onPress={() => ImagePicker.launchImageLibrary(configs.IMAGE_PICKER_OPTIONS, onSendImage)}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <SvgUri
                  width="25"
                  height="25"
                  uri={Image.resolveAssetSource(MediaIcon).uri}
                />
              </TouchableOpacity>
            </View>
          </>
        )}
        renderSend={props => (
          <Send
            {...props}
            containerStyle={styles.sendBtn}
          >
            <SvgUri
              width="35"
              height="35"
              uri={Image.resolveAssetSource(SendIcon).uri}
            />
          </Send>
        )}
        renderBubble={props => (
          <View>
            <View>
              <Bubble
                {...props}
                textStyle={{
                  right: {
                    color: colors.white,
                    fontSize: 14,
                  },
                  left: {
                    color: colors.gray,
                    fontSize: 14,
                  },
                }}
                wrapperStyle={{
                  left: {
                    backgroundColor: props?.currentMessage?.isHidden ? colors.lightGray : colors.white,
                  },
                  right: {
                    backgroundColor: props?.currentMessage?.isHidden ? colors.lightGray : colors.yellowColor,
                  },
                }}
              />
            </View>
            <View style={{alignItems: props.position === 'left' ? 'flex-start' : 'flex-end'}}>
              <Time
                {...props}
                containerStyle={{
                  left: {
                    marginLeft: 10,
                    marginTop: 5,
                  },
                  right: {
                    marginRight: 0,
                    marginTop: 5,
                  },
                }}
                timeTextStyle={{
                  left: {
                    color: colors.gray
                  },
                  right: {
                    color: colors.gray
                  }
                }}
              />
            </View>
          </View>
        )}
        renderTime={() => null}
        renderLoadEarlier={props => (
          <LoadEarlier
            {...props}
            label={i18n.t('chat.loadMore')}
            wrapperStyle={{
              backgroundColor: colors.white
            }}
            textStyle={{
              color: colors.darkYellow,
              fontSize: 14,
            }}
            activityIndicatorColor={colors.darkYellow}
          />
        )}
        // loadEarlier={loadEarlier}
        // isLoadingEarlier={isLoadingEarlier}
        // onLoadEarlier={() => {
        //   setIsLoadingEarlier(true);
        //   databaseInstance
        //     .ref(`messages/${channelData.channelKey}`)
        //     .orderByKey()
        //     .endAt(messages[0].key)
        //     // .limitToLast(PAGINATE + 1)
        //     .once('value')
        //     .then(snapshot => {
        //       if (snapshot.numChildren() < PAGINATE) {
        //         setLoadEarlier(false);
        //       }
        //       const messagesData = [];
        //       snapshot.forEach(item => {
        //         messagesData.push({ ...item.val(), key: item.key });
        //       });
        //       messagesData.pop();
        //       setMessages([...messagesData, ...messages]);
        //       setIsLoadingEarlier(false);
        //     });
        // }}
        onLongPress={onLongPress}
        renderMessage={renderMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  messageContainer: {
    backgroundColor: colors.lightYellow,
    paddingHorizontal: 10,
  },
  input: {
    borderWidth: 0.5,
    borderRadius: 30,
    borderColor: colors.grey,
    paddingLeft: 15,
    paddingRight: 15,
    marginTop: 10,
    marginBottom: 8,
    paddingTop: 8,
    marginRight: 10,
    lineHeight: 20,
  },
  selectMedia: {
    alignSelf: 'center',
    paddingLeft: 15,
  },
  sendBtn: {
    justifyContent: 'center',
    paddingRight: 10,
    alignSelf: 'center',
  },
});
