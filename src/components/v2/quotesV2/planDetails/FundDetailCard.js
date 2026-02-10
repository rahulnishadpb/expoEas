import React, {useMemo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';

const FundDetailCard = ({
  title,
  cardsData,
  planId,
  fundType,
  onFundDetailsHandler,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View>
      {planId !== 1003 && (
        <View style={style.fundContainer}>
          <View style={style.fundContainer1}>
            <Text style={{fontSize: 12}}>{Strings.FUND_NAME}</Text>
            <Text style={{fontSize: 11, fontWeight: 'bold'}}>{title}</Text>
            {fundType && (
              <View style={style.fundTypeSection}>
                <Text style={style.fundTypeText}>{fundType}</Text>
              </View>
            )}
          </View>
          <View style={style.fundbottomContainer}>
            {cardsData.map((item, i) => {
              let cardContainerStyle = null;
              switch (i) {
                case 0:
                  cardContainerStyle = style.fundbottomcontainer1;
                  break;
                case 1:
                  cardContainerStyle = style.fundbottomcontainer2;
                  break;
                case 2:
                  cardContainerStyle = style.fundbottomcontainer3;
                  break;
                default:
                  cardContainerStyle = style.fundbottomcontainer1;
                  break;
              }
              return (
                <View style={cardContainerStyle}>
                  <Text style={style.fundtext}>{item.key} </Text>
                  <Text style={style.fundtext1}>{item.value}</Text>
                </View>
              );
            })}
          </View>
          <TouchableOpacity
            onPress={() => {
              onFundDetailsHandler();
            }}
            style={style.fundfactContainer}>
            <SvgUri
              style={{height: 12, width: 12}}
              uri="https://cdn.policybazaar.ae/pbuae/images/icon-download-mobile-app.svg"
            />
            <Text style={style.fundfactText}>{Strings.FACT_SHEET}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default FundDetailCard;
