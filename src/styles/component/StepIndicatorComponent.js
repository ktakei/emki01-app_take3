import React from 'react';
import StepIndicator from 'react-native-step-indicator';
import Colors from "../colors";

const labels = ["ステップ","ステップ","ステップ","ステップ","ステップ","ステップ"];
const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize:30,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: Colors.lightBlue,
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: Colors.lightBlue,
  stepStrokeUnFinishedColor: Colors.colorDisabled,
  separatorFinishedColor: Colors.lightBlue,
  separatorUnFinishedColor: Colors.colorDisabled,
  stepIndicatorFinishedColor: Colors.lightBlue,
  stepIndicatorUnFinishedColor: Colors.white,
  stepIndicatorCurrentColor: Colors.white,
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 13,
  stepIndicatorLabelCurrentColor: Colors.lightBlue,
  stepIndicatorLabelFinishedColor: Colors.white,
  stepIndicatorLabelUnFinishedColor: Colors.colorDisabled,
  currentStepLabelColor: Colors.lightBlue,
  labelColor: Colors.lightBlue,
  labelSize: 11,
}

function StepIndicatorComponent(props){
  return (
    <>
      <StepIndicator
        stepCount={6}
        customStyles={customStyles}
        currentPosition={props.currentPosition}
        labels={labels}
      />
    </>
  );
}

export default StepIndicatorComponent;
