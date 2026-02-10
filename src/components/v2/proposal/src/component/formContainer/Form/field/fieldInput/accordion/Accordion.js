import React, { memo, useCallback, useState, useMemo } from 'react';
import { Text, View, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useSelector } from 'react-redux';
import RenderHtml from 'react-native-render-html';
import Icon from 'react-native-vector-icons/Feather';
import createStyles from './style';

// if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

function AccordionField({ field, value, handleChange }) {
  const styles = useMemo(() => createStyles(), []);
  
  const [isOpen, setIsOpen] = useState(false);
  const { label, content } = field;

  const toggle = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsOpen(prev => !prev);
  }, []);

  return (
    <View style={styles.accordion}>
      <View style={styles.accordionHeaderWrapper}>
        <TouchableOpacity onPress={toggle} style={styles.accordionHeader}>
          <View style={styles.headerTextWrapper}>
            <Text style={styles.label}>{label}</Text>
            <Icon
              name={isOpen ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={styles.iconColor}
              style={styles.icon}
            />
          </View>
        </TouchableOpacity>
        {isOpen && (
          <View style={styles.faqGrid}>
            <RenderHtml
              contentWidth={100}
              source={{ html: content }}
              baseStyle={styles.htmlContent}
            />
          </View>
        )}
      </View>
    </View>
  );
}

export default memo(AccordionField);
