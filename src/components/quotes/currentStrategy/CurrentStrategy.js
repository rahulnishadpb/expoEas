import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from './CurrentStrategyStyle';
import withPlanDetails from '../hoc/WithPlanDetails';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import Icons from '../../../utilities/IconsV2';
import { STRATEGY } from '../../../utilities/Constants';
import { toolTipText } from '../../../utilities/QuoteUtils';

const CurrentStrategy = ({
  title,
  toolBoxIcon,
  strategy,
  handleDetailsButtonClick,
  quote,
  enquiry,
}) => {
  const { HAYAH_TOOLTIP_TEXT, OTHER_TOOLTIP_TEXT2 } = toolTipText;
  const isHayah = quote?.providerId === 64;
  const strategyTooltipText = isHayah
    ? HAYAH_TOOLTIP_TEXT
    : OTHER_TOOLTIP_TEXT2;

  return (
    <View style={styles.sectionS1}>
      <View style={styles.sectionS1Inner}>
        <View style={styles.sectionS1Flex}>
          <Text style={styles.sectionS1Title}>{title}</Text>
          {toolBoxIcon && (
            <View style={styles.sectionToolbox}>
              <CustomTooltip text={strategyTooltipText}>
              <Image
                style={[styles.iconBlue]}
                resizeMode="contain"
                source={Icons.IC_INFORMATION}
              />
            </CustomTooltip>
            </View>
          )}
        </View>
        <View style={styles.sectionS1Right}>
          <View style={styles.strategyList}>
            {strategy.map(
              ({ name, allocationStrategy, fundName, fundId }, index) => (
                <View key={fundId} style={styles.strategyBadge}>
                  <View style={styles.fundNameContainer}>
                    <Text style={styles.fundNameText}>{`Fund${index + 1}`}</Text>
                  </View>
                  <View style={styles.percentContainer}>
                    <Text style={styles.percentValue}>{allocationStrategy}%</Text>
                  </View>
                </View>
              )
            )}
          </View>
          <TouchableOpacity
            style={styles.btnAddMore}
            onPress={() => handleDetailsButtonClick(quote, STRATEGY)}
            activeOpacity={0.8}
          >
            <Text style={styles.btnText}>+ More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default withPlanDetails(CurrentStrategy);
