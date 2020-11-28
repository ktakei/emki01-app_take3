import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StatusBar,
  Image
} from 'react-native';
import { VerticalContainer } from '../../styles/styledComponent';
import colors from '../../styles/colors';
import styles from '../../styles/home/homePage';
import getList from '../../repositories/remote/service/seller';


function HomePage() {
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    getList().then(data => {
      setSellers(data.data.data);
    });
  }, []);

  const renderDataUser = (value) => (
    <View style={{backgroundColor:
        colors.colorDisabled,
        borderRadius: 20,
        marginTop: 10,
        display: 'flex',
        flexDirection: 'row',
      }}
    >
      <Image
        source={{
            uri: value.item.profile_photo_url
          }}
        style={{width: 100, height: '100%'}}
      />
      <View style={{ marginLeft: 20 }}>
        <Text>Name: {value.item.name}</Text>
        <Text>Phone: {value.item.phone}</Text>
        <Text>Email: {value.item.email}</Text>
      </View>
    </View>
    )

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
        <FlatList
          data={sellers}
          renderItem={renderDataUser}
          keyExtractor={(item) => item.id.toString()}
        />
      </VerticalContainer>
    </>
  );
}

export default HomePage;
