import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },

  col_1: {
    flex: 1,
  },

  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.yellow,
  },

  buttonContainer: {
    backgroundColor: colors.yellow,
  },

  wrapperButton: {
    backgroundColor: colors.yellow,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },

  iconRequire: {
    color: colors.red
  },

  checkboxContainer: {
    flexDirection: "row",
    marginTop: 25,
    alignItems: "center"
  },

  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },

  informationContainer: {
    paddingVertical: 20,
    backgroundColor: 'white',
    paddingHorizontal: 15
  },

  wrapperItemInformation: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    flex: 1
  },

  iconBack: {
    marginLeft: 0,
    display: 'flex',
    flex: 0.3,
  },

  headerWrapper: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  iconCalendar: {
    position: 'absolute',
    right: 5,
  },

  calendarStyles: {
    width: '100%',
    backgroundColor: colors.white,
  },

  iconStyle: {
    top: 5,
    right: 5,
  },

  wrapperCheckbox: {
    marginTop: 10,
  },

  width_215_px: {
    width: 215,
  },

  labelGender: {
    fontSize: 12,
    marginLeft: -5,
    marginRight: 20,
  },

  fontSize_20: {
    fontSize: 20,
  },

  width_100_space_around: {
    width: '100%',
    marginTop: 15,
    justifyContent: 'space-around',
  },

  other_row: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },

  marginTop_20: {
    marginTop: 20,
  },

  alignItems_center: {
    alignItems: 'center',
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 0,
  fontSize: (props) => props.fontSize || 13,
  backgroundColor: (props) => props.backgroundColor || colors.white,
  borderColor: (props) => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  paddingLeft: (props) => props.paddingLeft || 6,
  marginTop: (props) => props.marginTop || 10,
  height: (props) => props.height || 28,
  width: (props) => props.width || '100%',
  color: colors.black
});

export default (styles);
