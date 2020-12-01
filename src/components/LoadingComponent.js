import React from 'react'
import { Modal, View, StyleSheet, ActivityIndicator } from 'react-native'

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#00000040'
  },
  activityIndicatorWrapper: {
    height: 100,
    width: 100,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around'
  }
})

export default function LoadingComponent(props) {

  return (
    <Modal transparent animationType="none" visible={props.loading}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator
            animating={props.loading}
            // size="large"
            color="black"
          />
        </View>
      </View>
    </Modal>
  )
}

