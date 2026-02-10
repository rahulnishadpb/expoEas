import React, {useMemo, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import InvestmentPopup from './InvestmentPopup';
import Strings from '../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const InvestmentQuotesFilter = ({
  enquiries,
  enquiryId,
  countryProductId,
  refUrl,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isShowInvestmentFilter, setIsShowInvestmentFilter] = useState(false);
  const Colors = getColors();
  const handleInvestmentFilterPopup = () => {
    setIsShowInvestmentFilter(!isShowInvestmentFilter);
  };
  return (
    <View>
      <TouchableOpacity
        style={style.popupRowContainer}
        onPress={() => handleInvestmentFilterPopup()}>
        <View style={style.investColumnSection}>
          <Text style={style.investText}>{Strings.INVESTMENT_AMT}</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={style.investText11}>
              {Strings.AED} {enquiries?.enquiries?.[0]?.investmentAmount}
            </Text>
            <Image
              style={[style.chevronImage, {tintColor: Colors.IC_BLUE}]}
              resizeMode="contain"
              source={{
                uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
              }}
            />
          </View>
        </View>
        <View style={style.investColumnSection}>
          <Text style={style.investText}>{Strings.INVESTMENT_AMT}</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={style.investText11}>
              {' '}
              {enquiries?.enquiries?.[0]?.investmentTerm?.name} {Strings.YEARS}
            </Text>
            <Image
              style={[style.chevronImage, {tintColor: Colors.IC_BLUE}]}
              resizeMode="contain"
              source={{
                uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
              }}
            />
          </View>
        </View>
        <View style={style.investColumnSection}>
          <Text style={style.investText}>{Strings.WITHDRAW_AFTER}</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={style.investText11}>
              {enquiries?.enquiries?.[0]?.withdrawalTerm?.name} {Strings.YEARS}
            </Text>
            <Image
              style={[style.chevronImage, {tintColor: Colors.IC_BLUE}]}
              resizeMode="contain"
              source={{
                uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
      {isShowInvestmentFilter && (
        <SafeAreaView style={{flex: 1}}>
          {isShowInvestmentFilter && (
            <Modal
              animationType="fade"
              transparent={true}
              visible={isShowInvestmentFilter}
              onRequestClose={handleInvestmentFilterPopup}>
              <TouchableOpacity
                activeOpacity={1}
                style={style.backdrop}
                onPress={() => handleInvestmentFilterPopup()}
              />
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={style.keyboardAvoidingView}>
                <View style={style.modalContainer}>
                  <InvestmentPopup
                    countryProductId={countryProductId}
                    enquiries={enquiries}
                    enquiryId={enquiryId}
                    refUrl={refUrl}
                    handleInvestmentFilterPopup={handleInvestmentFilterPopup}
                  />
                </View>
              </KeyboardAvoidingView>
            </Modal>
          )}
        </SafeAreaView>
      )}
    </View>
  );
};
export default InvestmentQuotesFilter;
