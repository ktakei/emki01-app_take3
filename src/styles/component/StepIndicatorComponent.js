import React from 'react';
import StepIndicator from 'react-native-step-indicator';
import Colors from "../colors";

const labels = ["アカウント\n情報","基本情報","販売品","活動場","証明書"];

const customStyles = {
  stepIndicatorSize: 25,
  currentStepIndicatorSize:30,
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeCurrentColor: Colors.yellowColor,
  stepStrokeWidth: 3,
  stepStrokeFinishedColor: Colors.yellowColor,
  stepStrokeUnFinishedColor: Colors.blurYellow,
  separatorFinishedColor: Colors.yellowColor,
  separatorUnFinishedColor: Colors.blurYellow,
  stepIndicatorFinishedColor: Colors.white,
  stepIndicatorUnFinishedColor: Colors.white,
  stepIndicatorCurrentColor: Colors.white,
  stepIndicatorLabelFontSize: 13,
  currentStepIndicatorLabelFontSize: 13,
  stepIndicatorLabelCurrentColor: Colors.white,
  stepIndicatorLabelFinishedColor: Colors.white,
  stepIndicatorLabelUnFinishedColor: Colors.white,
  currentStepLabelColor: Colors.yellowColor,
  labelColor: Colors.blurYellow,
  labelSize: 11,
}

function StepIndicatorComponent(props){
  return (
    <>
      <StepIndicator
        stepCount={5}
        customStyles={customStyles}
        currentPosition={props.currentPosition}
        labels={labels}
      />
    </>
  );
}

export default StepIndicatorComponent;
