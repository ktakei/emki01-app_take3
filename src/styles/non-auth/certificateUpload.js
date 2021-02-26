import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.yellow,
  },
  col_1: {
    flex: 1,
  },
  col_2: {
    flex: 2,
    marginLeft: 40,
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
  headerContainer: {
    display: 'flex',
    flex: 0.8,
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
    // backgroundColor: '#e7e7e7',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.blue,
    borderRadius: 20
  },
  hrStyle: {
    borderWidth: 1,
    borderColor: colors.colorDisabled,
    marginVertical: 25
  },
  iconDelete: {
    padding:2,
    paddingBottom:0,
    position: 'absolute',
    left: 90,
    top: -10,
    borderWidth: 2,
    borderColor: colors.colorDisabled,
    textAlign: 'center',
    borderRadius: 10,
    backgroundColor: colors.white
  },
  imageStyle: {
    width: 100,
    height: 80,
    position: 'relative'
  },
  alignItems_center: {
    alignItems: 'center',
  },
  fontSize_16: {
    fontSize: 16,
  },
  marginTop_10: {
    marginTop: 10,
  },
  viewRadio: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  radioForm: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  checked: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: colors.lightBlue,
  },
});

export default styles;
