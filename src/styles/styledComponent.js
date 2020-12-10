import styled from 'styled-components';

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
  flex: (props) => props.flex || '1',
  marginTop: (props) => props.marginTop || 25,
  textAlign: (props) => props.textAlign || 'center',
  color: (props) => props.color || 'black',
  fontSize: (props) => props.fontSize || 14,
  fontWeight: (props) => props.fontWeight || '200',
  textDecorationLine: (props) => props.textDecorationLine || 'none',
});
