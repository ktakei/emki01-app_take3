import { StyleSheet } from 'react-native';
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
    backgroundColor: colors.yellow,
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    paddingBottom: 20,
  },
  wrapperSteps: {
    marginTop: 20,
    marginBottom: 25
  },
  wrapperMessage: {
    backgroundColor: colors.yellow,
    marginHorizontal: 15,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  wrapperItemContainer: {
    display: 'flex',
    flex: 3,
    // justifyContent: 'center',
  },
  headerContainer: {
    display: 'flex', flex: 0.6,
  },
  horizontalLine: {
    height: 20,
    backgroundColor: colors.yellow,
    borderWidth: 1,
    borderColor: 'rgba(16, 16, 16, 1)',
    borderRadius: 1,
    borderStyle: 'dashed',
    zIndex: 0
  },
  hideTopLine: {
    position: 'absolute',
    left: -1,
    top: -1,
    width: '100%',
    height: '100%',
    backgroundColor: colors.yellow,
    zIndex: 1,
  },
  hideLeftLine: {
    position: 'absolute',
    right: -1,
    top: -1,
    width: 1,
    height: '100%',
    backgroundColor: colors.yellow,
    zIndex: 1
  },
  alignItems_center: {
    alignItems: 'center',
  },
});

export default styles;
