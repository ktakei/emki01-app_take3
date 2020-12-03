import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import MapView, { PROVIDER_GOOGLE, Marker, Callout } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { colors } from '../../styles';
import { nearest } from '../../repositories/remote/service/event';
import LoadingComponent from '../../components/LoadingComponent';
import DefaultEvent from '../../../assets/images/events/default_events.jpg';

export default function Map({navigation}) {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    Geolocation.getCurrentPosition(async data => {
      const {coords} = data;
      setLatitude(coords.latitude);
      setLongitude(coords.longitude);
      await search(coords.latitude, coords.longitude);
    });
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
          placeholder='Search'
          fetchDetails
          onPress={async (data, details = null) => {
            const { location } = details.geometry;
            setLatitude(location.lat);
            setLongitude(location.lng);
            await search(location.lat, location.lng);
          }}
          GooglePlacesDetailsQuery={{fields: 'geometry'}}
          query={{
            key: 'AIzaSyCzgcD-5YDmeAmrBK8G9cX37tEIMVP6cyA',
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
            {events.map((item, index) => (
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
                <Callout onPress={() => navigation.navigate('DetailEvent', item.id)}>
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
