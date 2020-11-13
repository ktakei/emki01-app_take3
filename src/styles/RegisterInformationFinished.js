import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "./colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: colors.yellow,
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    justifyContent: 'flex-start',
    paddingTop: 25,
  },

  horizontalLine: {
    height: 3,
    backgroundColor: colors.aquamarineBlue,
    borderWidth: 1,
    borderColor: 'rgba(16, 16, 16, 1)',
    borderRadius: 1,
    borderStyle: 'dashed',
    zIndex: 0,
    marginTop: 20,
  },
  hideTopLine: {
    position: 'absolute',
    left: -1,
    top: -1,
    width: '100%',
    height: '100%',
    backgroundColor: colors.aquamarineBlue,
    zIndex: 1,
  },
  hideLeftLine: {
    position: 'absolute',
    right: -1,
    top: -1,
    width: 1,
    height: '100%',
    backgroundColor: colors.aquamarineBlue,
    zIndex: 1
  },
  headerContainer: {
    display: 'flex', flex: 1,
  },
});

export default styles;
