import React, { Component } from 'react';
// eslint-disable-next-line import/no-unresolved,import/no-extraneous-dependencies
import Button from 'react-native-button';

import { Text, View, } from 'react-native';

// eslint-disable-next-line react/prefer-stateless-function
export default class CounterComponent extends Component {
  render() {
    return (
      <View style={{ flex: 1, marginTop: 30 }}>
        <Text style={{ margin: 20, fontWeight: 'bold', color: 'forestgreen', fontSize: 20 }}>
          Redux Sagas
        </Text>
        <View style={{ height: 50, margin: 10, flexDirection: 'row' }}>
          <Button
            containerStyle={{ padding: 10, height: 45, borderRadius: 10, backgroundColor: 'darkviolet' }}
            style={{ fontSize: 18, color: 'white' }}
            onPress={() => {
              this.props.onDecrement(1);
            }}
          >
            Decrement -
          </Button>
          {/* eslint-disable-next-line no-console */}
          {console.log(1111, 'this.props', this.props)}
          <Button
            containerStyle={{ padding: 10, height: 45, borderRadius: 10, backgroundColor: 'darkviolet',  marginLeft: 30 }}
            style={{ fontSize: 18, color: 'white'}}
            onPress={() => {
              this.props.onIncrement(1)
            }}
          >
            Increment +
          </Button>
        </View>
        <Text style={{ margin: 10, fontWeight: 'bold', color: 'darkblue', fontSize: 17}}>
          Counts: {this.props.times}
        </Text>
      </View>
    );
  }
}