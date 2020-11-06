import React from 'react';
import { TouchableOpacity } from 'react-native';
import {
  ButtonContainer,
  Label,
} from '../styles/component/buttonComponent';

function ButtonComponent(props){
  return (
    <TouchableOpacity
      disabled={props.disabled}
      onPress={props.onPress}
      activeOpacity={0.8}
    >
      <ButtonContainer
        {...props}
        backgroundColor={props.backgroundColor}
        width={props.width}
        height={props.height}
        marginTop={props.marginTop}
        paddingLeft={props.paddingLeft}
        paddingRight={props.paddingRight}
        borderRadius={props.borderRadius}
      >
        <Label fontWeight={props.fontWeight} fontSize={props.fontSize}>{props.title || ''}</Label>
        {props.title1 && <Label fontSize={props.fontSize}>{props.title1|| ''}</Label>}
      </ButtonContainer>
    </TouchableOpacity>
  );
}

export default ButtonComponent;
