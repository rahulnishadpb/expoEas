import React, {useMemo} from 'react';
import HTML from 'react-native-render-html';
import {Linking, View} from 'react-native';
import PropTypes from 'prop-types';
import createStyles from './style';
const RenderHtml = props => {
  const style = useMemo(() => createStyles(), []);
  if (props.htmlContent) {
    const htmlContent = `${props.htmlContent}`;
    return (
      <View style={style.HtmlMainContainer}>
        <HTML
          source={{html: htmlContent}}
          tagsStyles={{
            ...props.tagsStyles, // if you want to change color of HTML part
            ...tagStyles,
          }}
          baseStyle={props?.baseStyle} // if you want to change color of string part
          containerStyle={props.containerStyle}
          baseFontStyle={props.baseFontStyle}
          contentWidth={100}
          renderersProps={{a: {onLinkPress}}}
          renderers={props.renderers}
        />
      </View>
    );
  }
  return null;

  function onLinkPress(evt, href) {
    if (href) {
      Linking.openURL(href);
    }
  }
};
export default React.memo(RenderHtml);

const tagStyles = {
  h2: {
    marginTop: 2,
    marginBottom: 0,
  },
  p: {marginTop: 0},
};
