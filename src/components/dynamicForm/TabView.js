import {Text} from 'react-native';

const Title = props => {
  const {title, style, testID, onPress} = props;
  if (title) {
    return (
      <Text
        onPress={onPress}
        testID={testID}
        accessibilityLabel={testID}
        style={style}
        {...props}>
        {title}
      </Text>
    );
  }
  return null;
};
export {Title};
