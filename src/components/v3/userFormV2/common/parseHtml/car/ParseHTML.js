import React, { useMemo } from 'react';
import RenderHTML from 'react-native-render-html';
import { Linking, useWindowDimensions } from 'react-native';
import getColors from '../../../../../../utilities/Color';
const Colors = getColors();

// Define these BEFORE the component
const tagStyles = {
  // h2: {
  //   marginTop: 2,
  //   marginBottom: 0,
  // },
  // p: {
  //   marginTop: 0,
  //   color: '#253858',
  //   fontSize: 20,
  //   textAlign: 'center',
  //   fontWeight: '700',
  //   lineHeight: 28,
  //   span: {
  //     color: '#006edc',
  //     fontWeight: '700',
  //   },
  // },
  // span: {
  //   color: '#006edc',
  //   fontWeight: '700',
  // },
  // strong: {
  //   color: Colors.BLUE1,
  //   fontSize: 20,
  //   fontWeight: '700',
  // },
  div: {
    marginTop: 0,
    fontSize: 20,
    textAlign: 'center',
    fontWeight: '700',
    color: '#444',
    lineHeight: 24,
  },
  body: {
    color: Colors.BLACK,
    lineHeight: 20,
    textAlign: 'center',
  },
};

const classStyles = {
  'termSubHeading': {
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
    fontWeight: '700',
  },
  'discount': {
    color: '#006edc',
  }
};

/**
 * Parse Html text
 * @param {*} props
 */

const ParseHTML = ({
  htmlContent = '',
  tagsStyles = {},
  classesStyles = {},
  containerStyle,
  baseFontStyle = { color: Colors.DARK_GRAY, lineHeight: 20 },
  renderers,
}) => {
  const { width } = useWindowDimensions();

  const source = useMemo(() => {
    if (!htmlContent) return null;
    return { html: htmlContent };
  }, [htmlContent]);

  const mergedTagsStyles = useMemo(() => {
    return {
      ...tagStyles,
      ...tagsStyles,
      body: {
        ...tagStyles.body,
        ...baseFontStyle,
      },
    };
  }, [tagsStyles, baseFontStyle]);

  const mergedClassesStyles = useMemo(() => {
    return {
      ...classStyles,
      ...classesStyles,
    };
  }, [classesStyles]);

  const renderersProps = useMemo(
    () => ({
      a: {
        onPress: (event, href) => {
          if (href) {
            Linking.openURL(href);
          }
        },
      },
    }),
    []
  );

  if (!htmlContent || !source) {
    return null;
  }

  return (
    <RenderHTML
      source={source}
      contentWidth={width}
      tagsStyles={mergedTagsStyles}
      classesStyles={mergedClassesStyles}
      baseStyle={containerStyle}
      renderersProps={renderersProps}
      customRenderers={renderers}
    />
  );
};

export default React.memo(ParseHTML, (prevProps, nextProps) => {
  return (
    prevProps.htmlContent === nextProps.htmlContent &&
    prevProps.containerStyle === nextProps.containerStyle &&
    JSON.stringify(prevProps.baseFontStyle) === JSON.stringify(nextProps.baseFontStyle) &&
    prevProps.renderers === nextProps.renderers &&
    JSON.stringify(prevProps.tagsStyles) === JSON.stringify(nextProps.tagsStyles) &&
    JSON.stringify(prevProps.classesStyles) === JSON.stringify(nextProps.classesStyles)
  );
});