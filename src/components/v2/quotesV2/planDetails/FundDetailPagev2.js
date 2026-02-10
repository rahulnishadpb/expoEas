import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import RenderHTML from 'react-native-render-html';
import createStyles from './style';
import ValidationUtils from '../../../../utilities/ValidationUtils';

const FundDetailPagev2 = ({
  title,
  cardsData,
  planId,
  onFundDetailsHandler,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.fundSection}>
      <Text style={style.titleText}>{title}</Text>
      {cardsData.map((item, i) => {
        return (
          <View>
            {ValidationUtils.hasHTMLContent(item.key) ? (
              <RenderHTML contentWidth={400} source={{html: item.key}} />
            ) : (
              <View style={style.fundSection1}>
                <View style={style.keySection}>
                  <Text style={style.dotText}>·{'  '}</Text>
                  <Text style={style.keyText1}>{item.key} </Text>
                </View>
                <View style={style.valueSection}>
                  <Text style={style.valueText22}>{item.value}</Text>
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};
export default FundDetailPagev2;
