import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import database from '@react-native-firebase/database';

export default function Chat() {
  useEffect(() => {
    const onValueChange = database()
      .ref(`/userChats`)
      .on('value', snapshot => {
        console.log('User data: ', snapshot.val());
      });

    return () =>
      database()
        .ref(`/userChats`)
        .off('value', onValueChange);
  }, []);

  return (
    <View>
      <Text></Text>
    </View>
  );
}
