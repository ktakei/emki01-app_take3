import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },
  paddingHorizontal_15: {
    paddingHorizontal: 15,
    backgroundColor: colors.yellow,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.yellow,
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: colors.yellow,
    marginHorizontal: 5,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    // justifyContent: 'center',
  },
  iconStyle: {
    top: 15,
    right: 5,
  },
  headerContainer: {
    display: 'flex',
    flex: 0.8,
    paddingBottom: 10,
  },
  buttonAddAddress: {
    marginTop: 30,
    paddingHorizontal: 85
  },
  alignItems_center: {
    alignItems: 'center',
  },
  wrapperTitle: {
    display: 'flex', flexDirection: 'row',
    marginTop: 20
  },
  verticalLine:{
    height: "100%",
    width: 3,
    backgroundColor: colors.blue,
  },
  wrapperItem: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    flex: 1,
  },
  wrapperImg: {
    marginLeft: 5,
    marginRight: 8,
    backgroundColor: '#e7e7e7',
    width: 40,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapperImgFooter: {
    marginLeft: 5,
    marginRight: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.blue,
    borderRadius: 20
  },
  iconDelete: {
    padding: 2,
    paddingBottom:0,
    position: 'absolute',
    left: 80,
    top: 0,
    borderWidth: 2,
    borderColor: colors.colorDisabled,
    textAlign: 'center',
    borderRadius: 10,
    backgroundColor: colors.white
  },
  imageStyle: {
    width: 100,
    height: 80,
    position: 'relative',
    marginTop: 10
  },
});

export const InputTextElement = styled.TextInput({
  borderRadius: 4,
  padding: 5,
  fontSize: 16,
  backgroundColor: colors.white,
  borderColor: props => props.borderColor || colors.colorDisabled,
  borderWidth: 1,
  position: 'relative',
  marginTop: 10,
  height: 32,
  marginLeft: props => props.marginLeft || 0,
});

export default styles;
