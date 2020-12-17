import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  viewTitle: {
    justifyContent: 'center',
    backgroundColor: colors.colorDisabled,
  },

  textTitle: {
    padding: 8,
    fontSize: 18,
    fontWeight: 'bold',
  },

  viewItem: {
    flexDirection: 'row',
    height: 'auto',
    backgroundColor: colors.white,
  },

  viewInput: {
    flex: 3,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },

  viewButton: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 10,
    justifyContent: 'center',
  },

  wrapperButton: {
    backgroundColor: colors.white,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },

  wrapperInputPrice: {
    width: '70%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  inputPrice: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },

  wrapperItemCheckBox: {
    display: 'flex',
    flexDirection: 'row',
    marginRight: 35,
    marginTop: 10,
  },

  viewCheckBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  borderBottom: {
    borderBottomWidth: 1,
    borderColor: colors.colorDisabled,
  },

  marginRight_3: {
    marginRight: 3,
  },

  marginBottom_10: {
    marginBottom: 10,
  },

  marginLeft_15: {
    marginLeft: 15,
  },

  width_100: {
    marginRight: 5,
    width: 100,
  },

  positionAbsolute: {
    position: 'absolute',
    right: 10,
    top: 16,
  },

});

export default styles;
