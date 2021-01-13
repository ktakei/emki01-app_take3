import React, { useState, useEffect } from 'react';
import { Alert, Text, View, StyleSheet, Keyboard } from 'react-native';
import Moment from 'moment';
import 'moment/locale/ja';
import { VerticalContainer, TextWrapper } from '../../styles/styledComponent';
import LoadingComponent from '../../components/LoadingComponent';
import { colors } from '../../styles';
import i18n from "../../translations";
import InputText from '../../components/TextInput';
import {
  getEventDetail,
  registerSales,
} from '../../repositories/remote/service/event';
import ButtonComponent from '../../components/ButtonComponent';
import Validator from '../../utils/validation';

function RegisterSales ({route, navigation}) {
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState([]);
  const [totalSales, setTotalSales] = useState("");
  const [messageError, setMessageError] = useState("");
  const [validationErrors, setValidationErrors] = useState('');

  let onSubmitting = false;

  const isInvalid = () => {
    let isError = false;
    const validationInputErrors = {};
    const errorTotalSales = Validator.isInvalidTotalSales(totalSales);

    if (errorTotalSales) {
      validationInputErrors.totalSales = errorTotalSales;
      isError = true;
    }
    setValidationErrors(validationInputErrors);
    onSubmitting = false;

    return isError;
  };

  useEffect(() => {
    if (route.params.idEvent) {
      eventDetail();
    }
  }, [route.params.idEvent]);


  const eventDetail = async () => {
    await setLoading(true);
    try {
      const {idEvent} = route.params;
      const response = await getEventDetail(idEvent);
      if (response.status === 200) {
        const event = response.data;
        setEvents(event);
        setTotalSales(event.myBooking?.pivot?.sales.toString())
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  }

  const formatDate = (time) => {
    Moment.locale( 'ja');
    return Moment(time, 'YYYY年MM月DD日').format('YYYY年MM月DD日');
  }

  const onSubmit = async () => {
    Keyboard.dismiss();
    if (onSubmitting) {
      return;
    }
    onSubmitting = true;
    if (!isInvalid()) {
      await setLoading(true);
      try {
        const data = {
          event: route.params.idEvent,
          sales: totalSales
        };
        const response = await registerSales(data);
        if (response.status === 200) {
          Alert.alert(null, i18n.t("messSalesRegistrationComplete"),
          [
            { text: "OK", onPress: () => {
              navigation.navigate("HomePage");
              setLoading(false);
            }}
          ],
        );
        } else {
          setMessageError("金額の上限を超えております。数量を調整してください。");
        }
      } catch (e) {
        setMessageError("金額の上限を超えております。数量を調整してください。");
        console.log('Error', e)
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <VerticalContainer backgroundColor={colors.yellow} style={styles.container}>
      <LoadingComponent loading={loading} />
      <TextWrapper fontWeight="bold">{i18n.t("eventName")}</TextWrapper>
      <InputText
        value={events.name}
        disabled={false}
        style={styles.inputStyle}
      />
      <TextWrapper fontWeight="bold">{i18n.t("home.startDate")}</TextWrapper>
      <InputText
        value={`${formatDate(events.start_date)} ~ ${formatDate(events.end_date)}`}
        disabled={false}
        style={styles.inputStyle}
      />
      <TextWrapper fontWeight="bold">{i18n.t("TotalSales")}</TextWrapper>
      <View style={styles.itemContainer}>
        <View style={{ flex: 1}}>
          <InputText
            defaultValue={totalSales}
            style={{marginTop: 0}}
            onChangeText={(text) => setTotalSales(text.replace(/[^0-9]/g, ''))}
            error={validationErrors.totalSales || messageError}
            keyboardType='numeric'
          />
        </View>
        <Text style={styles.iconStyle}>￥</Text>
      </View>
      <View style={styles.wrapperButton}>
        <ButtonComponent 
          title={i18n.t('registerUser.registration')}
          backgroundColor={colors.blue}
          fontSize="30"
          fontWeight="bold"
          width={130}
          height={60}
          onPress={() => onSubmit()}
        />
      </View>
    </VerticalContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    paddingHorizontal: 20,
  },
  inputStyle: {
    height: 60,
    backgroundColor: colors.colorDisabled
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: 10
  },
  iconStyle: {
    fontSize:22,
    fontWeight: 'bold',
    marginLeft: 5
  },
  wrapperButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 40
  }
});

export default RegisterSales;
