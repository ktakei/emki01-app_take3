import { Linking, StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  mapStyle: {
    width: '100%',
    height: '100%',
  },

  paddingRight_8: {
    paddingRight: 8,
  },

  height_250: {
    height: 250,
  },

  col_1: {
    flex: 1,
  },

  textTitle: {
    fontSize: 16,
    paddingTop: 10,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },

  marginTop_3: {
    marginTop: 3,
  },

  padding_5: {
    padding: 5,
  },

  backgroundBlue: {
    backgroundColor: colors.blue,
  },

  textIndexing: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  textDate: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: 'bold',
    alignSelf: 'center',
    flexDirection: 'row',
  },

  textOnlyDate: {
    fontSize: 18,
    marginRight: 10,
    fontWeight: 'bold',
    alignSelf: 'center',
  },

  textOnlyTime: {
    fontSize: 14,
    marginRight: 10,
    fontWeight: 'bold',
    alignSelf: 'center',
  },

  viewCheckBox: {
    marginLeft: 5,
    marginBottom: 10,
  },

  itemCheckBox: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 45,
    marginTop: 10,
  },

  marginRight_5: {
    marginRight: 5
  },

  marginLeft_5: {
    marginLeft: 5,
  },

  description: {
    fontSize: 14,
    paddingTop: 10,
    color: colors.darkGray,
    marginBottom: 20,
    marginHorizontal: 15,
  },

  province: {
    fontSize: 14,
    paddingTop: 20,
    marginBottom: 5,
    color: colors.darkGray,
    marginHorizontal: 15,
  },

  textMail: {
    fontSize: 16,
    marginTop: 5,
    fontWeight: 'bold',
  },

  viewImage: {
    position: 'absolute',
    right: 20,
    top: 5,
    zIndex: 1000,
  },

  col_1_row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 30,
  },

  row: {
    flexDirection: 'row',
  },

  checkInBtn: {
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: colors.yellowColor,
    padding: 15,
    borderRadius: 30,
  },

  bookingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.grey
  },

  wrapperRate: {
    paddingTop: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 15,
  },

  col_1_center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#00000040',
  },

  viewModal: {
    height: 'auto',
    borderWidth: 0.5,
    borderColor: colors.borderColor,
    backgroundColor: colors.white,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  textCheckout: {
    textAlign: 'center',
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 8,
    paddingRight: 8,
    fontSize: 20,
  },

  fontSize_16: {
    fontSize: 16
  },

  viewTextRegistration: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 8,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: colors.borderColor,
  },

  viewTextRating: {
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 8,
  },

  marginRight_10: {
    marginRight: 10,
  },

  menuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey
  },

  styleIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  col_3: {
    flex: 3,
  },

  linking: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 15,
  },
  linkingBtn: {
    backgroundColor: colors.yellowColor,
    flexDirection: 'row',
    padding: 10,
    borderRadius: 20,
  },
  linkingBtnText: {
    color: colors.white,
    marginLeft: 5,
    alignSelf: 'center'
  },

  section: {
    marginTop: 15,
    backgroundColor: colors.white,
  },

  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dateSection: {
    backgroundColor: colors.borderColorBottom,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    marginHorizontal: 15,
    marginBottom: 5,
    borderRadius: 5,
  },

  btnBookingContainer: {
    marginHorizontal: 40,
    color: colors.white,
    paddingVertical: 5,
    borderRadius: 25,
    borderWidth: 0,
    marginTop: 10,
  },
  btnBookingText: {
    fontSize: 14,
    color: colors.white,
  },
});

export default styles;
