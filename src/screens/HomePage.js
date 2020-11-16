import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  CheckBox,
  Modal,
  FlatList,
  StatusBar,
  Image
} from 'react-native';
import { useDispatch } from 'react-redux';
import { VerticalContainer, TextWrapper } from '../styles/styledComponent';
import colors from '../styles/colors';
import styles from '../styles/RegisterInformationFinished';
import ButtonComponent from '../components/ButtonComponent';
import {asyncLogoutAction} from '../actions/authAction';
import i18n from '../translations';
import { get } from '../repositories/remote/network';


function HomePage(props){
  const { navigation } = props;

  const [sellers, setSellers] = useState([]);

  const dispatch = useDispatch();
  const logout = () => {
    dispatch(asyncLogoutAction())
  };

  useEffect(() => {
    get('https://emki.ml/api/sellers').then(data => {
      setSellers(data.data.data);
      console.log(data.data.data);
    }).catch(error => console.log(error));
  }, []);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
        <FlatList
          style={{flex: 1, marginTop: 200}}
          data={sellers}
          renderItem={(item) => <Text>{item.name}</Text>}
          keyExtractor={(item) => item.id}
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
