import styled from 'styled-components/native';

export const ButtonContainer = styled.View({
  display: 'flex',
  flexDirection: (props) => props.flexDirection || 'row',
  borderRadius: (props) => props.borderRadius || 4,
  backgroundColor: (props) => props.backgroundColor || 'rgba(244, 10, 81, 0.96)',
  height: (props) => props.height || 40,
  marginTop: (props) => props.marginTop || 10,
  alignItems: 'center',
  justifyContent: (props) => props.justifyContent || 'center',
  width: (props) => props.width || 'auto',
  paddingLeft: (props) => props.paddingLeft || 0,
  paddingRight: (props) => props.paddingRight || 0,
  textAlign: 'center',
  flexWrap: 'nowrap'
});

export const Label = styled.Text({
  color: (props) => props.labelColor || 'white',
  fontWeight: (props) => props.fontWeight || 'bold',
  fontSize: (props) => props.fontSize || 18,
});
