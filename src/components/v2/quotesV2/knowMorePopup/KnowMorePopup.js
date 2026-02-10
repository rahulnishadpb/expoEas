import React, {useMemo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Strings from '../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import FormatUtils from '../../../../utilities/FormatUtils';

const KnowMorePopup = ({
  singleQuotes,
  userSelectionHandler,
  handleKnowMoreVisible,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  let premiumData = [
    {
      id: 1,
      label: 'Basic Sum Assured : ',
      unit: singleQuotes?.basicSumInsured?.unit,
      content: singleQuotes?.basicSumInsured?.value,
      usd: FormatUtils.roundOffPremium(singleQuotes?.basicSumInsured?.id),
      usdUnit: 'USD',
      usdValue: FormatUtils.roundOffPremium(singleQuotes?.basicSumInsured?.USDRate),
    },
    {
      id: 2,
      label: 'Amount Invest per month : ',
      unit: singleQuotes?.payableAmount?.unit,
      content: singleQuotes?.payableAmount?.value,
      usdUnit: 'USD',
      usdValue: FormatUtils.roundOffPremium(
        singleQuotes?.payableAmount?.id * 0.27173913,
      ),
    },
    {
      id: 3,
      label: 'Policy Term : ',
      content: `${singleQuotes?.selection?.term} Years`,
    },
    {
      id: 4,
      label: 'Premium Paying Term : ',
      content: `${
        singleQuotes?.selection?.payTerm === null
          ? singleQuotes?.selection?.term
          : singleQuotes?.selection?.payTerm
      } years`,
    },
  ];

  return (
    <View
      style={{
        backgroundColor: Colors.WHITE,
        borderRadius: 7,
        borderColor: Colors.CARD_BORDER,
      }}>
      <View style={style.container}>
        <Text style={style.text}>{Strings.YOUR_INVESTMENT_DETAILS}</Text>
      </View>
      <View style={style.greyline}></View>
      <View style={style.limitValueSection}>
        {premiumData?.map(detail => {
          return (
            <View key={detail.detailId} style={style.limitsContainer}>
              <View style={style.limitWidth}>
                <Text style={style.text1}>{detail.label}</Text>
              </View>
              <View>
                <Text style={style.text2}>
                  {detail.unit} {detail.content}
                  {detail.usdUnit && detail.usdValue ? (
                    <>
                      ({detail.usdUnit} {detail.usdValue})
                    </>
                  ) : null}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
      <View style={style.noteContainer}>
        <Text style={{fontSize: 9, fontWeight: 'bold', color: Colors.V2_Text}}>
          {Strings.NOTE_}:
        </Text>
        <Text style={style.noteText}>{Strings.THE_INVESTMENT_AMOUNT}</Text>
      </View>
      <TouchableOpacity
        style={style.clickContainer}
        onPress={() => {
          userSelectionHandler(singleQuotes.selection, singleQuotes);
          handleKnowMoreVisible();
        }}>
        <Text style={style.clickText}>{Strings.CLICK_TO_PROCEED}</Text>
      </TouchableOpacity>
    </View>
  );
};
export default KnowMorePopup;
