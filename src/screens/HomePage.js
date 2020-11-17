import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StatusBar,
  Image
} from 'react-native';
import { useDispatch } from 'react-redux';
import { VerticalContainer } from '../styles/styledComponent';
import colors from '../styles/colors';
import styles from '../styles/RegisterInformationFinished';
import ButtonComponent from '../components/ButtonComponent';
import {asyncLogoutAction} from '../actions/authAction';
import i18n from '../translations';
import getList from '../repositories/remote/service/seller';


function HomePage() {
  const [sellers, setSellers] = useState([]);

  const dispatch = useDispatch();
  const logout = () => {
    dispatch(asyncLogoutAction())
  };

  useEffect(() => {
    getList().then(data => {
      setSellers(data.data.data);
    });
  }, []);

  const renderDataUser = (value) => {
    return (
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
  }

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
        <FlatList
          data={sellers}
          renderItem={renderDataUser}
          keyExtractor={(item) => item.id.toString()}
        />
        <View style={styles.wrapperItemContainer} />
        <View style={styles.wrapperButton}>
          <ButtonComponent
            backgroundColor={colors.green}
            flexDirection="row"
            fontSize="25"
            fontWeight="bold"
            title={i18n.t('home.logout')}
            onPress={() => logout()}
          />
        </View>
      </VerticalContainer>
    </>
  );
}

export default HomePage;
