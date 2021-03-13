import styled from 'styled-components';
import colors from './colors';

export const VerticalContainer = styled.View({
  flex: (props) => props.flex || 1,
  flexDirection: 'column',
  backgroundColor: (props) => props.backgroundColor || 'white',
});

export const HorizontalContainer = styled.View({
  flex: (props) => props.flex || 1,
  flexDirection: 'row',
  backgroundColor: (props) => props.backgroundColor || 'white',
});

export const ItemContainer = styled.View({
  flex: (props) => props.flex || 1,
});

export const TextWrapper = styled.Text({
  marginTop: (props) => props.marginTop || 25,
  marginLeft: (props) => props.marginLeft || 0,
  marginRight: (props) => props.marginRight || 0,
  textAlign: (props) => props.textAlign || 'center',
  color: (props) => props.color || colors.darkGrey,
  fontSize: (props) => props.fontSize || 14,
  fontWeight: (props) => props.fontWeight || '200',
  textDecorationLine: (props) => props.textDecorationLine || 'none',
});
