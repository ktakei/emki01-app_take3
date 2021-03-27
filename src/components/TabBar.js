import React from 'react';
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';

import { colors } from '../styles';

export function TabBar({routes, setIndex, currentIndex}) {
  return (
    <View style={styles.container}>
      {routes.map((button, i) => (
        <TouchableOpacity
          key={Math.random()}
          style={[styles.button, i === currentIndex && styles.buttonHighlight]}
          onPress={() => setIndex(i)}
        >
          <Text style={i === currentIndex ? {color: colors.white} : {color: colors.labelColorGrey}}>{button.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 40,
    margin: 15,
    padding: 5
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,

    elevation: 0,
  },
  buttonHighlight: {
    backgroundColor: colors.yellowColor,
    borderRadius: 40
  }
});
