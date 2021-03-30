import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import MapView, { PROVIDER_GOOGLE, Marker, Callout } from 'react-native-maps';
import GetLocation from 'react-native-get-location';
import { colors } from '../../styles';
import { nearest } from '../../repositories/remote/service/event';
import LoadingComponent from '../../components/LoadingComponent';
import DefaultEvent from '../../../assets/images/events/default_events.jpg';
import i18n from '../../translations';

export default function Map({navigation}) {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 60000,
    })
      .then(async location => {
        setLatitude(location.latitude);
        setLongitude(location.longitude);
        await search(location.latitude, location.longitude);
      })
      .catch(error => {
        const { code, message } = error;
        console.warn(code, message);
      })
  }, []);

  const search = async (lat, lng) => {
    await setLoading(true);
    try {
      const response = await nearest({latitude: lat, longitude: lng});
      setEvents(response.data);
    } catch (e) {
      setEvents([]);
    } finally {
      await setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <LoadingComponent loading={loading} />
      <View style={styles.searchContainer}>
        <GooglePlacesAutocomplete
          ref={inputRef}
          debounce={1000}
          placeholder={i18n.t('common.search')}
          fetchDetails
          onPress={async (data, details = null) => {
            const { location } = details.geometry;
            setLatitude(location.lat);
            setLongitude(location.lng);
            await search(location.lat, location.lng);
          }}
          GooglePlacesDetailsQuery={{fields: 'geometry'}}
          query={{
            key: 'AIzaSyAC5vctGyB4qetLm5Cjzsd9AWGrrEo1Crc',
            language: 'ja',
          }}
          styles={{
            textInput: {
              borderColor: colors.grey,
              borderWidth: 1,
            },
          }}
        />
      </View>
      <View style={styles.mapContainer}>
        {latitude && longitude && (
          <MapView
            style={styles.mapStyle}
            region={{
              latitude,
              longitude,
              latitudeDelta: 0.0052,
              longitudeDelta: 0.0052,
            }}
            provider={PROVIDER_GOOGLE}
            onPress={() => inputRef.current?.blur()}
          >
            <Marker
              coordinate={{latitude, longitude}}
              pinColor={colors.darkYellow}
            />
            {events && events.length > 0 && events.map((item, index) => (
              <Marker
                key={item.id.toString()}
                zIndex={events.length - index + 1}
                coordinate={{
                  latitude: parseFloat(item.latitude),
                  longitude: parseFloat(item.longitude),
                }}
              >
                <Image
                  source={item.images.length > 0 ? {uri: item.images[0]} : DefaultEvent}
                  style={styles.eventImage}
                />
                <Callout onPress={() => navigation.navigate('DetailEvent', {id: item.id})}>
                  <View>
                    <Text>
                      {item.name}
                    </Text>
                  </View>
                </Callout>
              </Marker>
            ))}
          </MapView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 10,
    flex: 1,
    position: 'absolute',
    top: 0,
    zIndex: 2,
    width: '100%'
  },
  mapContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapStyle: {
    width: '100%',
    height: '100%',
  },
  eventImage: {
    width: 50,
    height: 50,
  },
});
