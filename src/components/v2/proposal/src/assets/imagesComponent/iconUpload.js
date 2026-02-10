import React from 'react';
import Svg, { Path, G, Defs, ClipPath } from 'react-native-svg';

const IconUpload = ({ width = 15, height = 16, fill = "#007bff" }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 15 16" xmlns="http://www.w3.org/2000/svg">
      <Defs>
        <ClipPath id="clipPath">
          <Path d="M0 0h15v16H0z" fill={fill} />
        </ClipPath>
      </Defs>
      <G data-name="Group 19126">
        <G data-name="Group 19128" clipPath="url(#clipPath)">
          <Path
            data-name="Path 11184"
            d="M14.025 0a1.186 1.186 0 0 1 .4.335q1.649 1.889 3.3 3.774a.549.549 0 0 1 .167.481.5.5 0 0 1-.535.41c-.588 0-1.177.008-1.765 0-.169 0-.2.049-.2.2q.008 3.1 0 6.2c0 .413-.186.6-.6.6h-1.806a.513.513 0 0 1-.586-.582V5.184c0-.165-.048-.19-.2-.187C11.636 5 11.062 5 10.49 5a.53.53 0 0 1-.54-.294.519.519 0 0 1 .128-.6q1.7-1.938 3.393-3.88a1.166 1.166 0 0 1 .3-.228z"
            transform="translate(-6.4)"
            fill={fill}
          />
          <Path
            data-name="Path 11185"
            d="M0 31.1h1.875c.1 0 .128.026.128.128C2 32.139 2 33.05 2 33.961c0 .117.028.144.144.144q5.359-.005 10.717 0c.116 0 .145-.026.144-.144C13 33.055 13 32.149 13 31.243c0-.116.027-.145.144-.144.62.007 1.239 0 1.859 0v4.219a1 1 0 0 1-.4.623 1.013 1.013 0 0 1-.446.158H.781a.977.977 0 0 1-.708-.546c-.038-.073-.032-.159-.073-.232z"
            transform="translate(0 -20.102)"
            fill={fill}
          />
        </G>
      </G>
    </Svg>
  );
};

export default IconUpload;
