import React from 'react';
import { useSelector } from 'react-redux';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './PlanInformationStyle';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import Icons from '../../../utilities/IconsV2';

function PlanInformation({
  planTitle,
  planNumber,
  illustratedValue,
  year,
  usdBadge,
  toolTipContent,
  USDValue,
  riskType,
  classNameProp,
}) {

  const { showInUsd } = useSelector(state => state.quotesReducer);
  const generateToolTipContent = (toolTipItems) => {
    return (
      <View style={styles.tipContentFlex}>
        {toolTipItems.map((item, index) => (
          <Text key={index} style={styles.itemsContent}>
            {item.isStarred ? <Text style={styles.starredText}>{item.text}</Text> : item.text}
          </Text>
        ))}
      </View>
    );
  };
  return (
    <View style={[styles.container, classNameProp && styles[classNameProp]]}>
        <Text style={[styles.metricLabel, classNameProp && styles[classNameProp + 'Label']]}>
          {planTitle}
        </Text>

        {toolTipContent && (
          <TouchableOpacity style={styles.toolTipOpen} activeOpacity={0.8}>
            <View style={styles.tipOpenContent}>
              {generateToolTipContent(toolTipContent)}
            </View>
          </TouchableOpacity>
        )}

      {planNumber && (
        <Text style={[styles.metricValue, classNameProp && styles[classNameProp + 'Value']]}>
            {planNumber}
        </Text>
      )}

      {USDValue && <Text style={styles.usdBadge}>{`≈USD ${USDValue}`}</Text>}
      {riskType && <Text style={[styles.usdBadge, styles.rskTypBdg]}>{riskType}</Text>}

      {illustratedValue && (
        <View style={[styles.aedSection, classNameProp && styles[classNameProp + 'AedSection']]}>
          <Text style={[styles.aedTitle, classNameProp && styles[classNameProp + 'AedTitle']]}>{illustratedValue}</Text>
          {year && <Text style={styles.aedYearBadge}>{year}</Text>}
        </View>
      )}

      {showInUsd && illustratedValue && (
        classNameProp === 'investment-quote-card-price-section' ? (
          <LinearGradient
            colors={['#f8f4e2', '#fff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.usdBadge, classNameProp && styles[classNameProp + 'UsdBadge']]}
          >
            <Text style={[styles.usdBadgeText, classNameProp && styles[classNameProp + 'UsdBadgeText']]}>{usdBadge}</Text>
          </LinearGradient>
        ) : (
          <Text style={[styles.usdBadge, classNameProp && styles[classNameProp + 'UsdBadge']]}>{usdBadge}</Text>
        )
      )}
    </View>
  );
}

export default PlanInformation;
