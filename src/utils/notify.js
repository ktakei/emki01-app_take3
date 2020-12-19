import messaging from '@react-native-firebase/messaging';
import {navigate} from '../store/actions/navigationActions';

async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
    console.log(await messaging().getToken());
  }
}

async function registerDeviceForRemoteMessages() {
  try {
    await messaging().registerDeviceForRemoteMessages();
    await messaging().subscribeToTopic('all');
    await messaging().subscribeToTopic('user');
    return await messaging().getToken();
  } catch (e) {
    console.log(e);
    return null;
  }
}

async function unregisterDeviceForRemoteMessages() {
  try {
    await messaging().unregisterDeviceForRemoteMessages();
    await messaging().unsubscribeFromTopic('all');
    await messaging().unsubscribeFromTopic('user');
    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}

async function setup() {
  await requestUserPermission();
  messaging().getInitialNotification().then(remoteMessage => {
      if (remoteMessage) {
        if (remoteMessage?.data?.id) {
          navigate("HomeTab", {
            screen: "NoticeDetail",
            params: {id: remoteMessage.data.id},
            initial: false,
          });
        } else {
          navigate("HomeTab", {
            screen: "Notice",
            initial: false,
          });
        }
      }
    });

  messaging().onMessage(async remoteMessage => {
    console.log('Notify handled in the foreground!', remoteMessage);
  });

  messaging().setBackgroundMessageHandler(async notification => {
    console.log('Notify handled in the background!', notification);
  });
}

export default {
  setup,
  registerDeviceForRemoteMessages,
  unregisterDeviceForRemoteMessages,
};
