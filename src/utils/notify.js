import messaging from '@react-native-firebase/messaging';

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
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage.notification,
        );
      }
    });

  messaging().onMessage(async remoteMessage => {
    console.log(JSON.stringify(remoteMessage));
  });

  messaging().setBackgroundMessageHandler(async notification => {
    console.log('Message handled in the background!', notification);
  });
}

export default {
  setup,
  registerDeviceForRemoteMessages,
  unregisterDeviceForRemoteMessages,
};
