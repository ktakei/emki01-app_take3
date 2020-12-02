import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import MapView, { PROVIDER_GOOGLE, Marker, Callout } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { colors } from '../../styles';

const fakeEvents = [
  {
    latitude: 21.030217,
    longitude: 105.785681,
    image: 'https://picsum.photos/200',
    name: 'event 1',
  },
  {
    latitude: 21.029416,
    longitude: 105.786083,
    image: 'https://picsum.photos/200',
    name: 'event 2',
  },
  {
    latitude: 21.030435,
    longitude: 105.786343,
    image: 'https://picsum.photos/200',
    name: 'event 3',
  },
  {
    latitude: 21.030054,
    longitude: 105.784466,
    image: 'https://picsum.photos/200',
    name: 'event 4',
  },
  {
    latitude: 21.029136,
    longitude: 105.784876,
    image: 'https://picsum.photos/200',
    name: 'event 5',
  }
];

export default function Map() {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    Geolocation.getCurrentPosition(data => {
      const {coords} = data;
      setLatitude(coords.latitude);
      setLongitude(coords.longitude);
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <GooglePlacesAutocomplete
          ref={inputRef}
          debounce={1000}
          placeholder='Search'
          fetchDetails
          onPress={(data, details = null) => {
            const { location } = details.geometry;
            setLatitude(location.lat);
            setLongitude(location.lng);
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
            {fakeEvents.map(item => (
              <Marker
                key={Math.random().toString()}
                coordinate={{
                  latitude: item.latitude,
                  longitude: item.longitude,
                }}
              >
                <Image source={{uri: item.image}} style={styles.eventImage} />
                <Callout onPress={() => console.log(item.name)}>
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
