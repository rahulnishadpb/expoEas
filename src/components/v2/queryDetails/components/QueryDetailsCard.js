import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {
  EXPAND_ICON,
  COLLAPSE_ICON,
} from '../utils/queryDetailsUtils';
import Strings from '../../../../utilities/Strings';
import {QueryDetailsContent} from './QueryDetailsContent';

export const QueryDetailsCard = ({
  queryDetailsData,
  isExpanded,
  onToggleExpanded,
  isShowMore,
  onShowMore,
  onShowLess,
  style,
}) => {
  return (
    <View style={style.queryDetailsCard}>
      <TouchableOpacity
        style={style.queryDetailsHeader}
        onPress={onToggleExpanded}>
        <Text style={style.queryDetailsTitle}>{Strings.QUERY_DETAILS}</Text>
        <Text style={style.expandIcon}>
          {isExpanded ? EXPAND_ICON : COLLAPSE_ICON}
        </Text>
      </TouchableOpacity>

      {isExpanded && (
        <QueryDetailsContent
          queryDetailsData={queryDetailsData}
          isShowMore={isShowMore}
          onShowMore={onShowMore}
          onShowLess={onShowLess}
          style={style}
        />
      )}
    </View>
  );
};

