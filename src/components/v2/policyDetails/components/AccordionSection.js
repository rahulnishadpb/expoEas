import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';

const AccordionSection = React.memo(({title, isExpanded, onToggle, children, style}) => {
  return (
    <View style={style.accordionContainer}>
      <TouchableOpacity
        style={style.accordionHeader}
        onPress={onToggle}
        activeOpacity={0.7}>
        <Text style={style.accordionTitle}>{title}</Text>
        <CustomImage
          source={{
            uri: isExpanded
              ? Icons.IC_UP_BLUE_CHEVRON
              : Icons.IC_DOWN_BLUE_CHEVRON,
          }}
          style={style.chevronIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {isExpanded && <View style={style.accordionContent}>{children}</View>}
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.title === nextProps.title &&
    prevProps.isExpanded === nextProps.isExpanded &&
    prevProps.onToggle === nextProps.onToggle
  );
});

AccordionSection.displayName = 'AccordionSection';

export default AccordionSection;

