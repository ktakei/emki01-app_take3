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

  marginBottom_20: {
    marginBottom: 20,
  },

  height_250: {
    height: 250,
  },

  col_1: {
    flex: 1,
  },

  textTitle: {
    marginLeft: 5,
    fontSize: 16,
    paddingVertical: 5,
    fontWeight: 'bold',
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
    marginLeft: 5,
    fontSize: 18,
    fontWeight: 'bold',
    paddingVertical: 2,
  },

  textDate: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: 'bold',
    paddingVertical: 3,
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

  marginBottom_3: {
    marginBottom: 3,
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
    justifyContent: 'center'
  },

  bookingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: colors.grey
  },

  wrapperRate: {
    paddingVertical: 10,
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    paddingRight: 5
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

  viewButtonRouteGuidance: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginRight: 5,
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default styles;
