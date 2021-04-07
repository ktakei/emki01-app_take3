import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity } from 'react-native';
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

  const [newLatitudeDelta, setNewLatitudeDelta] = useState(0.0052);
  const [newLongitudeDelta, setNewLongitudeDelta] = useState(0.0052);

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

  const searchNewRegion = async () => {
    await search(latitude, longitude);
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
      <View style={styles.searchBtnContainer}>
        <TouchableOpacity
          style={styles.buttonSearch}
          activeOpacity={0.8}
          onPress={searchNewRegion}
        >
          <Text style={styles.textRegion}>
            {i18n.t('searchThisArea')}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.mapContainer}>
        {latitude && longitude && (
          <MapView
            style={styles.mapStyle}
            region={{
              latitude,
              longitude,
              latitudeDelta: newLatitudeDelta,
              longitudeDelta: newLongitudeDelta,
            }}
            provider={PROVIDER_GOOGLE}
            onPress={() => inputRef.current?.blur()}
            onRegionChangeComplete={async (region) => {
              setNewLatitudeDelta(region.latitudeDelta);
              setNewLongitudeDelta(region.longitudeDelta);
              setLatitude(region.latitude);
              setLongitude(region.longitude);
            }}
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
    zIndex: 3,
    width: '100%'
  },
  searchBtnContainer: {
    padding: 10,
    flex: 1,
    position: 'absolute',
    top: 60,
    zIndex: 2,
    alignSelf: 'center',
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
  buttonSearch: {
    backgroundColor: colors.yellowColor,
    height: 30,
    borderRadius: 20,
    justifyContent: 'center',
  },
  textRegion: {
    paddingHorizontal: 15,
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
