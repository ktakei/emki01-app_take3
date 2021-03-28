/* eslint-disable no-nested-ternary, prefer-promise-reject-errors, array-callback-return */
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SceneMap, TabView } from 'react-native-tab-view';
import { useDispatch, useSelector } from 'react-redux';
import TabBar from '../../components/TabBar';
import EditUserInformation from './edit-profile/EditUserInformation';
import EditItem from './edit-profile/EditItem';
import EditActivityField from './edit-profile/EditActivityField';
import EditCertificateUpload from './edit-profile/EditCertificateUpload';
import { getAuthUser } from '../../store/actions/editProfileActions';
import { styles } from '../../styles/non-auth/registerUserInformation';
import ButtonComponent from '../../components/ButtonComponent';
import colors from '../../styles/colors';
import LoadingComponent from '../../components/LoadingComponent';

const Route1 = () => (
  <View style={{ flex: 1 }}>
    <EditUserInformation />
  </View>
);

const Route2 = () => (
  <View style={{ flex: 1 }}>
    <EditItem />
  </View>
);

const Route3 = () => (
  <View style={{ flex: 1 }}>
    <EditActivityField />
  </View>
);

const Route4 = () => (
  <View style={{ flex: 1 }}>
    <EditCertificateUpload />
  </View>
);

export default function EditProfile({ route, navigation }) {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.editProfileReducer.user);
  const isLoading = useSelector((state) => state.editProfileReducer.isLoading);
  const addresses = useSelector((state) => state.editProfileReducer.addresses);
  const images = useSelector((state) => state.editProfileReducer.images);
console.log(images, 'images')
  const [index, setIndex] = useState(0);

  useEffect(() => {
    dispatch(getAuthUser());
  }, []);

  const [routes] = useState([
    { key: 'Route1', title: '基本情報' },
    { key: 'Route2', title: '販売品' },
    { key: 'Route3', title: '活動場' },
    { key: 'Route4', title: '証明書' },
  ]);

  const onSubmit = async () => {
    // console.log(1, 'onSubmit');
    //
  }

  const renderScene = SceneMap({
    Route1,
    Route2,
    Route3,
    Route4,
  });

  const renderTabBar = () => (
    <>
      <TabBar
        routes={routes}
        setIndex={setIndex}
        currentIndex={index}
      />
    </>
  );

  return (
    <>
      <LoadingComponent loading={isLoading} />
      <View style={{ flex: 1, backgroundColor: colors.lightYellow }}>
        <TabView
          renderTabBar={renderTabBar}
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
        />
      </View>
      <>
        <View style={styles.wrapperButton}>
          <View style={styles.alignItems_center}>
            <ButtonComponent
              fontSize="18"
              height="60"
              paddingLeft="120"
              paddingRight="120"
              borderRadius="30"
              backgroundColor={isLoading ? colors.colorDisabled : colors.yellowColor}
              // title={i18n.t('registerUserInformation.next')}
              title="Save Edit"
              onPress={() => onSubmit()}
              disabled={isLoading}
            />
          </View>
        </View>
      </>
    </>
  );
}
