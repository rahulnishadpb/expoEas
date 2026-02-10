import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SvgXml} from 'react-native-svg';

const SvgImage = ({url, fill, width = 32, height = 32, style = {}, ...props}) => {
  const [svgXmlData, setSvgXmlData] = useState(null);

  useEffect(() => {
    const fetchSvg = async () => {
      try {
        const response = await fetch(url);
        const svgText = await response.text();
        setSvgXmlData(svgText);
      } catch (error) {
        console.error('Error fetching SVG:', error);
      }
    };

    if (url) {
      fetchSvg();
    }
  }, [url]);

  const changeFillColor = (xmlData, fillColor) => {
    const fillColorChanged = fillColor
      ? xmlData.replace(/fill="(.*?)"/g, `fill="${fillColor}"`)
      : xmlData;
    return fillColorChanged;
  };

  return (
    <View style={{width, height}}>
      {svgXmlData && (
        <SvgXml
          xml={changeFillColor(svgXmlData, fill)}
          width={width}
          height={height}
          {...props}
        />
      )}
    </View>
  );
};

export default SvgImage;
