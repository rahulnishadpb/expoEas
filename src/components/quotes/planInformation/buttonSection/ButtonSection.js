import React from 'react';
import { TouchableOpacity, Text, Image, View } from 'react-native';
import styles from './ButtonSectionStyle';

const ButtonSection = ({ title, buttonName, buttonIcon, handleClick }) => {
  const isPlanActionBarStyle = buttonName === 'btn--color-2' || buttonName === 'width--details';

  return (
    <TouchableOpacity
      style={[styles.btnCss, styles[buttonName]]}
      onPress={handleClick}
      activeOpacity={0.8}
    >
      {buttonIcon && (
        <Image
          source={{ uri: buttonIcon }}
          style={styles.buttonIcon}
          resizeMode="contain"
        />
      )}
      <Text style={[styles.btnCssText, isPlanActionBarStyle && styles['btn--color-2Text']]}>{title}</Text>
      {isPlanActionBarStyle ? (
        <Text style={styles.chevronIcon}>›</Text>
      ) : (
        <View style={styles.circleArrow}>
          <View style={styles.arrowInner} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default ButtonSection;
