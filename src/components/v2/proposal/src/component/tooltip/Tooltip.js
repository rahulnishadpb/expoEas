import React, { useState, useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, Modal, Image, Dimensions } from 'react-native';
import { useSelector } from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './style';

const Tooltip = ({ info }) => {
  const styles = useMemo(() => createStyles(), []);
  const [visible, setVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: null, right: null });
  const iconRef = useRef(null);

  if (!info) return null;

  const getTooltipWidth = () => {
    const isImage = /<img\s+src=/.test(info);
    
    if (isImage) {
      return 150 + 20; 
    } else {
      const estimatedWidth = Math.min(info.length * 7 + 20, 200);
      return Math.max(estimatedWidth, 100);
    }
  };

  const getTooltipHeight = () => {
    const isImage = /<img\s+src=/.test(info);
    
    if (isImage) {
      return 100 + 20; 
    } else {
      const tooltipWidth = getTooltipWidth();
      const lineHeight = 18; 
      const padding = 20; 
      
      const charsPerLine = Math.floor((tooltipWidth - 20) / 7);
      const estimatedLines = Math.ceil(info.length / charsPerLine);
      
      const textHeight = estimatedLines * lineHeight;
      return textHeight + padding;
    }
  };

  const handleShowTooltip = () => {
    iconRef.current.measure((fx, fy, width, height, px, py) => {
      const screenWidth = Dimensions.get('window').width;
      const tooltipWidth = getTooltipWidth();
      const tooltipHeight = getTooltipHeight();
      
      let top = py - tooltipHeight + 10;
      let left = null;
      let right = null;

      // Calculate space available on the right side of the icon
      const spaceOnRight = screenWidth - (px + width);
      
      if (spaceOnRight >= tooltipWidth + 10) {
        // Enough space on the right, position beside the icon
        left = px + width + 5;
      } else {
        // Not enough space, position with right: 5
        right = 5;
      }

      setTooltipPosition({ top, left, right });
      setVisible(true);
    });
  };

  const handleHideTooltip = () => setVisible(false);

  const isImage = /<img\s+src=/.test(info);
  let content;
  if (isImage) {
    const match = info.match(/<img\s+src=["']([^"']+)["']/);
    const src = match ? match[1] : null;
    content = src ? <Image source={{ uri: src }} style={styles.image} /> : null;
  } else {
    content = <Text style={styles.tooltipText}>{info}</Text>;
  }

  return (
    <View>
      <TouchableOpacity
        ref={iconRef}
        onPressIn={handleShowTooltip}
        onPressOut={handleHideTooltip}
        style={styles.iconWrap}
      >
        <MaterialIcons name="info" size={20} color={styles.iconColor} />      
      </TouchableOpacity>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={handleHideTooltip}
      >
        <TouchableOpacity style={styles.overlay} onPress={handleHideTooltip} activeOpacity={1}>
          <View
            style={[
              styles.tooltip,
              {
                top: tooltipPosition.top,
                ...(tooltipPosition.left !== null && { left: tooltipPosition.left }),
                ...(tooltipPosition.right !== null && { right: tooltipPosition.right }),
              },
            ]}
          >
            {content}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Tooltip;