import React from "react";
import { Text } from "react-native";
import RenderHtml from "react-native-render-html";
import { useWindowDimensions } from "react-native";

const HtmlOrTextRenderer = ({ content, textStyle }) => {
  const { width } = useWindowDimensions();
  
  // Check if content includes any HTML tags
  const isHtml = /<\/?[a-z][\s\S]*>/i.test(content);
  
  if (isHtml) {
    return (
      <RenderHtml
        contentWidth={width}
        source={{ html: content }}
      />
    );
  }
  
  return <Text style={textStyle}>{content}</Text>;
};

export default HtmlOrTextRenderer
