import { StyleSheet } from 'react-native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderBottomWidth: 0.5,
    borderColor: colors.colorDisabled,
  },

  col_1: {
    flex: 1,
  },

  col_3: {
    flex: 3,
  },

  col_7: {
    flex: 7,
  },

  col_1_column: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: colors.white,
  },

  col_1_row: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.white,
  },

  viewNameEvent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  texViewMoreLess: {
    color: colors.lightBlue,
    marginTop: 5,
  },

  textTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  textTime: {
    marginLeft: 10,
    fontSize: 14,
  },

  viewComment: {
    textAlign: 'left',
    marginTop: 10,
  },

  wrapperRate: {
    paddingVertical: 10,
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomColor: colors.colorDisabled,
    borderBottomWidth: 1,
    flexDirection: 'row',
  },

  wrapperButton: {
    paddingVertical: 15,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonComment: {
    flexDirection: 'row',
    width: 150,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.colorDisabled,
    borderWidth: 1,
    borderRadius: 15,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },

  modalView: {
    margin: 20,
    backgroundColor: colors.darkYellow,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 20,
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    width: 220
  },

  closeButton: {
    backgroundColor: colors.lightBlue,
    borderRadius: 5,
    paddingVertical: 10,
    elevation: 2,
    width: 80,
  },

  textStyle: {
    color: colors.white,
    fontWeight: "bold",
    textAlign: "center",
  },

  modalText: {
    marginBottom: 10,
    textAlign: "center",
    fontWeight: 'bold',
    fontSize: 20,
  },

  styleInput: {
    height: 90,
  },

  buttonModal: {
    flexDirection: 'row',
    marginTop: 10,
  },

  notData: {
    marginTop: 10,
    alignItems: 'center',
    fontSize: 18,
    justifyContent: 'center',
    textAlign: 'center',
  },

  modalRaking: {
    backgroundColor: colors.white,
    padding: 10,
    width: "100%",
    marginBottom: 10,
  },
});

export default styles;
