import {Image, ImageStyle, View} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import SvgImage from '../../image/SvgImage'; // Import your custom SvgImage component

/**
 * Custom Image component that handles both SVG and raster images (PNG, JPG, WebP).
 *
 * @param {Object} props - Image props
 * @param {Object|string} props.source - Image source (local require() or { uri })
 * @param {ImageStyle} [props.style] - Style for the image
 * @param {("cover"|"contain"|"stretch"|"repeat"|"center")} [props.resizeMode] - Image scaling mode
 * @param {string} [props.fill] - Fill color (for SVG images only)
 * @returns {JSX.Element}
 */
const CustomImage = ({source, style, resizeMode, fill, ...props}) => {
  if (!source) {return null;} // Handle missing sources gracefully

  // Extract dimensions from style
  const flatStyle = Array.isArray(style) ? Object.assign({}, ...style) : style;
  const imgWidth = flatStyle?.width || 32;
  const imgHeight = flatStyle?.height || 32;

  // Check if source is a local SVG component (from react-native-svg-transformer)
  // When you require() an SVG, it returns a React component (function)
  const isLocalSvgComponent = typeof source === 'function' ||
    (typeof source === 'object' && source.default && typeof source.default === 'function');

  if (isLocalSvgComponent) {
    const SvgComponent = typeof source === 'function' ? source : source.default;
    return (
      <View style={[style, {overflow: 'hidden'}]}>
        <SvgComponent width={imgWidth} height={imgHeight} fill={fill} {...props} />
      </View>
    );
  }

  // Check if source is a plain URL string
  const isPlainUrl = typeof source === 'string' &&
    (source.startsWith('http://') || source.startsWith('https://'));

  // Check if source is an object with uri property
  const isRemoteObject =
    typeof source === 'object' &&
    typeof source.uri === 'string' &&
    source.uri !== '';

  const isRemote = isPlainUrl || isRemoteObject;
  const uri = isRemoteObject ? source.uri : source;
  const isSvg = typeof uri === 'string' && uri.toLowerCase().endsWith('.svg');

  return (
    <View style={[style, {overflow: 'hidden'}]}>
      {isRemote && isSvg ? (
        <SvgImage url={uri} fill={fill} width={imgWidth} height={imgHeight} {...props} />
      ) : isRemote ? (
        <FastImage
          source={{uri}}
          style={style}
          resizeMode={resizeMode || FastImage.resizeMode.contain}
          {...props}
        />
      ) : (
        <Image
          source={source}
          style={style}
          resizeMode={resizeMode}
          {...props}
        />
      )}
    </View>
  );
};

export default CustomImage;
