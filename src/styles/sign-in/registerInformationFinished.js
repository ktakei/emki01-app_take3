import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    flex: 0.6,
    alignItems: 'center',
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: "white",
    marginHorizontal: 15,
    paddingHorizontal: 10,
    paddingVertical: 30,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    
    elevation: 7,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    justifyContent: 'center',
  },
  headerContainer: {
    display: 'flex', flex: 0.6,
  },
  horizontalLine: {
    height: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'rgba(16, 16, 16, 1)',
    borderRadius: 1,
    borderStyle: 'dashed',
    zIndex: 0
  },
  hideTopLine: {
    position: 'absolute',
    left: -1, top: -1,
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
    zIndex: 1,
  },
  hideLeftLine: {
    position: 'absolute',
    right: -1,
    top: -1,
    width: 1,
    height: '100%',
    backgroundColor: 'white',
    zIndex: 1
  },
});

export default styles;