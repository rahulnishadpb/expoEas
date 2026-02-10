import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Icons from 'react-native-vector-icons/MaterialIcons';

const Accordion = ({ sections, ...props }) => {
  const [active, setActive] = useState(true);
  const heights = useSharedValue(1);
  useEffect(() => {
    setActive(props.active);
    const isOpen = props.active;
    heights.value = withTiming(!isOpen ? 0 : 1, { duration: 300 });
  }, [props.active]);

  const toggleSection = () => {
    setActive(prev => {
      heights.value = withTiming(prev ? 0 : 1, { duration: 300 });
      return !prev;
    });
  };
  const section = sections[0];
  const animatedStyle = useAnimatedStyle(() => ({
    height: heights.value ? 'auto' : 0,
    opacity: heights.value,
  }));
  return (
    <View style={styles.section}>
      <TouchableOpacity onPress={() => toggleSection()} style={styles.header}>
        <Text style={styles.headerText} numberOfLines={2}>{section.title}</Text>
        <View style={styles.iconContainer}>
          <Icons
            name={active ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
            size={24}
            color="#64748B"
          />
        </View>
      </TouchableOpacity>
      {section.content ? <Animated.View style={[styles.content, animatedStyle]}>
        {typeof section.content === 'string' ? (
          <Text>{section.content}</Text>
        ) : (
          section.content
        )}
      </Animated.View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 0,
    borderWidth: 0,
    borderRadius: 0,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 48,
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    flexShrink: 0,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  content: {
    backgroundColor: '#FFFFFF',
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 0,
  },
});

export default Accordion;
