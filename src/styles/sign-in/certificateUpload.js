import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';
import colors from "../colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    flex: 0.6,
    alignItems: 'center',
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: "white",
    marginHorizontal: 15,
    paddingHorizontal: 10,
    paddingVertical: 30,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    // justifyContent: 'center',
  },
  headerContainer: {
    display: 'flex', flex: 0.8,
  },
  wrapperTitle: {
    display: 'flex', flexDirection: 'row',
    marginTop: 20
  },
  verticleLine:{
    height: "100%",
    width: 3,
    backgroundColor: colors.blue,
  },
  wrapperItem: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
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
  }
});

export default styles;