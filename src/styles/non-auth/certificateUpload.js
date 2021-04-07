import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightYellow,
  },
  col_1: {
    flex: 1,
  },
  col_2: {
    flex: 2,
    backgroundColor: colors.white
  },
  paddingHorizontal_15: {
    paddingHorizontal: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.lightYellow,
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: colors.lightYellow,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
  },
  headerContainer: {
    paddingHorizontal: 15,
    display: 'flex',
    flex: 0.8,
  },
  wrapperTitle: {
    display: 'flex',
    flexDirection: 'row',
    marginVertical: 20,
    paddingHorizontal: 15,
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
    paddingRight: 10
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
  hrStyle: {
    borderWidth: 1,
    borderColor: colors.colorDisabled,
    marginVertical: 25
  },
  iconDelete: {
    paddingBottom:0,
    position: 'absolute',
    left: 80,
    top: -10,
    textAlign: 'center',
    borderRadius: 10,
  },
  imageStyle: {
    width: 90,
    height: 60,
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
    paddingLeft: 10,
    borderBottomWidth: 1,
    borderColor: colors.borderColorBottom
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
    backgroundColor: colors.black,
  },
  stylesInput: {
    borderColor: colors.white,
    color: colors.textInputColor,
    height: 40,
    fontSize: 12,
  },
  viewInput: {
    flex: 2,
    // paddingHorizontal: 10,
    paddingBottom: 5,
    marginTop: -5,
  },
  selectItemContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.borderColorBottom
  },
  imageFooterStyle: {
    width: 60,
    borderRadius: 60
  },
  textDes: {
    color: colors.labelColorGrey,
    paddingTop: 5
  },
  viewError: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  viewItem: {
    flexDirection: 'row',
    height: 'auto',
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderColor: colors.borderColorBottom,
  },
  col_2_start: {
    flex: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textTitle: {
    paddingLeft: 10,
    fontSize: 12,
    color: colors.darkGrey,
  },
  iconStart: {
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.red,
  },
  imageSquareStyle: {
    width: 80,
    height: 80,
  }
});

export default styles;
