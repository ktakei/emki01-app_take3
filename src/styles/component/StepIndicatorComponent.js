import React from 'react';
import StepIndicator from 'react-native-step-indicator';
import Colors from '../../styles/colors';

const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize:30,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: Colors.green,
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: Colors.green,
  stepStrokeUnFinishedColor: Colors.colorDisabled,
  separatorFinishedColor: Colors.green,
  separatorUnFinishedColor: Colors.colorDisabled,
  stepIndicatorFinishedColor: Colors.green,
  stepIndicatorUnFinishedColor: Colors.white,
  stepIndicatorCurrentColor: Colors.white,
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 13,
  stepIndicatorLabelCurrentColor: Colors.green,
  stepIndicatorLabelFinishedColor: Colors.white,
  stepIndicatorLabelUnFinishedColor: Colors.colorDisabled,
  currentStepLabelColor: Colors.green,
  labelColor: Colors.green,
  labelSize: 11,
}

function StepIndicatorComponent(props){
  return (
    <>
      <StepIndicator
        stepCount={6}
        customStyles={customStyles}
        currentPosition={props.currentPosition}
      />
    </>
  );
}

export default StepIndicatorComponent;
