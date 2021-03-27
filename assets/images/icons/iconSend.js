import * as React from "react";
import Svg, { G, Path, Rect } from 'react-native-svg';
import colors from '../../../src/styles/colors';

function IconSend() {
  return (
    <Svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 32 32">
      <G id="Group_173" data-name="Group 173" transform="translate(-333 -693)">
        <Rect id="Rectangle_71" data-name="Rectangle 71" width="32" height="32" rx="16" transform="translate(333 693)" fill={colors.yellowColor} />
        <G id="Group_65" data-name="Group 65" transform="translate(89 558.5)">
          <Path id="Path_78" data-name="Path 78" d="M266.192,142.5h0a.779.779,0,0,1,.58.284.963.963,0,0,1,.217.783l-1.826,12.922a.851.851,0,0,1-.8.774.731.731,0,0,1-.293-.064l-11.56-5.169a.92.92,0,0,1-.513-.8.943.943,0,0,1,.442-.873l13.386-7.753a.72.72,0,0,1,.363-.1m0-1a1.713,1.713,0,0,0-.864.238l-13.387,7.754a1.971,1.971,0,0,0,.164,3.451l11.561,5.169a1.717,1.717,0,0,0,.7.151,1.843,1.843,0,0,0,1.786-1.634l1.826-12.922a1.887,1.887,0,0,0-1.787-2.207Z" fill="#fff" />
          <Path id="Path_79" data-name="Path 79" d="M255.5,154l7.505-6.622a.222.222,0,0,1,.34.276L259,155.313Z" fill="#fff" />
          <Path id="Path_80" data-name="Path 80" d="M260,155.5l-2.183,2.981A1,1,0,0,1,256,157.9V154" fill="#fff" />
        </G>
      </G>
    </Svg>
  )
}

export default IconSend;
