import messaging from '@react-native-firebase/messaging';
import { Notifier } from 'react-native-notifier';
import {navigate} from '../store/actions/navigationActions';

async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    // console.log('Authorization status:', authStatus);
    // console.log(await messaging().getToken());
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

function navigateToNotify(remoteMessage) {
  if (remoteMessage?.data?.type === "chat") {
    navigate("ChatTab");
    return;
  }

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

async function setup() {
  await requestUserPermission();
  messaging().getInitialNotification().then(remoteMessage => {
    if (remoteMessage) {
      navigateToNotify(remoteMessage);
    }
  });

  messaging().onMessage(async remoteMessage => {
    Notifier.showNotification({
      title: remoteMessage.notification.title,
      description: remoteMessage.notification.body,
      duration: 5000,
      onPress: () => {
        navigateToNotify(remoteMessage);
      },
    });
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
