import React, { useState, useEffect } from 'react';
import { Alert, Text, View, StyleSheet, Keyboard } from 'react-native';
import Moment from 'moment';
import 'moment/locale/ja';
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
    return Moment(time, 'YYYY/MM/DD').format('YYYY/MM/DD');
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
    <View style={styles.container}>
      <LoadingComponent loading={loading} />

      <View style={styles.height_20} />

      <View style={styles.backgroundColor_White}>
        <Text style={styles.textName}>
          {events.name}
        </Text>
      </View>

      <Text style={styles.titleDate}>
        {i18n.t("home.startDate")}
      </Text>

      <View style={styles.backgroundColor_White}>
        <Text style={styles.textDate}>
          {`${formatDate(events.start_date)} ~ ${formatDate(events.end_date)}`}
        </Text>
      </View>

      <Text style={styles.textSales}>
        {i18n.t("TotalSales")}
      </Text>

      <View style={styles.itemContainer}>
        <View style={styles.col_1}>
          <InputText
            defaultValue={totalSales}
            style={styles.stylesButton}
            onChangeText={(text) => setTotalSales(text.replace(/[^0-9]/g, ''))}
            error={validationErrors.totalSales || messageError}
            keyboardType='numeric'
            placeholder={i18n.t("searchEvent.pleaseEnter")}
            placeholderTextColor={colors.placeholderDate}
            textAlign='right'
            value={totalSales}
            removeText={() => setTotalSales('')}
          />
        </View>
      </View>

      <View style={styles.wrapperButton}>
        <ButtonComponent
          title={i18n.t('registerSales')}
          backgroundColor={colors.yellowColor}
          fontSize="16"
          fontWeight="bold"
          paddingLeft={130}
          paddingRight={130}
          borderRadius={30}
          height={56}
          onPress={() => onSubmit()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },

  col_1: {
    flex: 1,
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
  },

  height_20: {
    height: 20,
    backgroundColor: colors.lightYellow,
  },

  backgroundColor_White: {
    backgroundColor: colors.white,
  },

  textName: {
    color: colors.darkGrey,
    fontWeight: 'bold',
    fontSize: 16,
    padding: 10,
  },

  titleDate: {
    color: colors.darkGrey,
    fontWeight: 'bold',
    fontSize: 16,
    padding: 10,
    paddingTop: 20,
  },

  textDate: {
    color: colors.darkGrey,
    fontWeight: 'bold',
    fontSize: 14,
    padding: 10,
  },

  textSales: {
    color: colors.darkGrey,
    fontWeight: 'bold',
    fontSize: 16,
    padding: 10,
    paddingBottom: 5,
    paddingTop: 20,
  },

  stylesButton: {
    marginTop: 5,
    borderRadius: 0,
    fontSize: 12,
    paddingRight: 0,
  },
});

export default RegisterSales;
