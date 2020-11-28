import React from 'react';
import { TouchableOpacity } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { View } from 'react-native-animatable';
import {
  ButtonContainer,
  Label,
} from '../styles/component/ButtonComponent';
import { colors } from '../styles';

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
        <Label labelColor={props.labelColor} fontWeight={props.fontWeight} fontSize={props.fontSize}>{props.title || ''}</Label>
        {props.title1 && <Label fontSize={props.fontSize}>{props.title1|| ''}</Label>}
        {props.isArrowRight && (
          <View style={{marginLeft: 10}}>
            <AntDesign name="arrowright" size={30} color={colors.white} />
          </View>
        )}
      </ButtonContainer>
    </TouchableOpacity>
  );
}

export default ButtonComponent;
