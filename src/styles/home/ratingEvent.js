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
    marginTop: 5,
  },

  viewNameEvent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  texViewMoreLess: {
    color: colors.textInputColor,
    marginTop: 5,
    fontSize: 12,
  },

  textTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkGrey,
  },

  textTime: {
    marginLeft: 10,
    fontSize: 12,
    color: colors.labelColorGrey,
  },

  viewComment: {
    textAlign: 'left',
    marginTop: 5,
  },

  wrapperRate: {
    paddingTop: 10,
    flexDirection: 'row',
  },

  wrapperButton: {
    display: 'flex',
    flexDirection: 'row',
    paddingVertical: 10,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.borderColorBottom,
  },

  buttonComment: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 70,
    paddingRight: 70,
    height: 40,
    borderRadius: 30,
    backgroundColor: colors.yellowColor,
    marginTop: 5,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },

  modalView: {
    margin: 20,
    backgroundColor: colors.white,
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
    width: 300
  },

  closeButton: {
    borderRadius: 20,
    paddingVertical: 10,
    elevation: 2,
    width: 100,
  },

  textStyle: {
    color: colors.white,
    textAlign: "center",
  },

  modalText: {
    marginBottom: 10,
    textAlign: "center",
    fontWeight: 'bold',
    fontSize: 18,
  },

  styleInput: {
    height: 90,
  },

  buttonModal: {
    flexDirection: 'row',
    marginTop: 10,
  },

  modalRaking: {
    backgroundColor: colors.white,
    padding: 10,
    width: "100%",
    marginBottom: 10,
  },

  wrapperItems: {
    padding: 10,
    borderBottomColor: colors.lightYellow,
    borderBottomWidth: 10,
  },

  paddingTop: {
    borderTopColor: colors.lightYellow,
    borderTopWidth: 10,
  },

  textComment: {
    fontSize: 14,
    color: colors.white,
    marginLeft: 10,
  },

  viewItemTop: {
    padding: 10,
    borderBottomColor: colors.colorDisabled,
    borderBottomWidth: 1,
  },
});

export default styles;
