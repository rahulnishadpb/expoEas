import React, {useMemo} from 'react';
import {
  Modal,
  ScrollView,
  TouchableOpacity,
  Image,
  View,
  Text,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Strings from '../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Icons from '../../../../utilities/IconsV2';
import FormatUtils from '../../../../utilities/FormatUtils';

const DetailsModal = ({isDetailsPopVisible, setIsDetailsPopVisible}) => {
  const {planData, enquiries, parentEnquiries} = useSelector(
    state => state.thankyou,
  );
  const style = useMemo(() => createStyles(), []);

  const renderInnerUi = ({
    index,
    relationshipName,
    enquiryId,
    pbMatrixLeadId,
    list,
  }) => {
    return (
      <View key={index} style={style.memberdetailsContainer}>
        <View style={style.memberdetailsContainer1}></View>
        <View style={style.memberCardSection}>
          <View style={style.flexSection1}>
            {relationshipName ? (
              <View style={style.memberLengthSection}>
                <Text style={style.memberText}>{relationshipName}</Text>
              </View>
            ) : null}
          </View>
          <View style={style.idSection}>
            {renderTitleAndValue(
              index,
              Strings.ENQUIRY_ID,
              enquiryId,
              style.enquirySection,
            )}
            {renderTitleAndValue(
              index,
              Strings.LEAD_ID,
              pbMatrixLeadId,
              style.enquirySection,
            )}
          </View>
          <View style={style.greyline}></View>
          <View style={style.basicVatSection}>
            {list?.map((listItem, listIndex) => {
              return renderTitleAndValue(
                listIndex,
                listItem?.id,
                listItem?.value,
                style.basicSection,
              );
            })}
          </View>
        </View>
      </View>
    );
  };

  const renderTitleAndValue = (ind, key, value, viewStyle) => {
    return value ? (
      <View key={ind} style={viewStyle}>
        <Text style={style.basicVattext1}>{key}</Text>
        <Text style={style.basicVattext2}>{value}</Text>
      </View>
    ) : null;
  };

  const renderMemberBreakup = () => {
    return planData?.membersBreakup?.map((item, index) => {
      const memberData = enquiries?.enquiries?.find(
        single => single?.enquiryId === item?.encryptedEnquiryId,
      );
      const relation = planData?.membersData?.find(
        m => m.id === item?.memberId,
      );
      if (!memberData) {
        return null;
      }
      return renderInnerUi({
        index,
        name: memberData?.user?.name,
        relationshipName: relation?.relationshipName,
        enquiryId: item?.enquiryId ?? 'NA',
        pbMatrixLeadId: item?.pbMatrixLeadId || 'NA',
        list: createPremList({
          basicPremium: item?.basicPremium,
          vat: item?.vat,
          addonPremium: item?.addonPremium,
          insurerCharges: item?.insurerCharges,
          insurerDiscount: item?.insurerDiscount,
        }),
      });
    });
  };

  const createPremList = ({
    basicPremium,
    vat,
    addonPremium,
    insurerCharges,
    insurerDiscount,
  }) => {
    return [
      {
        id: Strings.BASIC,
        value: basicPremium
          ? `${Strings.AED} ${FormatUtils.formatNumber(basicPremium)}`
          : null,
      },
      {
        id: Strings.VAT,
        value: vat ? `${Strings.AED} ${FormatUtils.formatNumber(vat)}` : null,
      },
      {
        id: Strings.ADDON_PREMIUM,
        value: addonPremium
          ? `${Strings.AED} ${FormatUtils.formatNumber(addonPremium)}`
          : null,
      },
      {
        id: Strings.INSURER_CHARGE,
        value: insurerCharges
          ? `${Strings.AED} ${FormatUtils.formatNumber(insurerCharges)}`
          : null,
      },
      {
        id: Strings.INSURER_DIS,
        value: insurerDiscount
          ? `${Strings.AED} ${FormatUtils.formatNumber(insurerDiscount)}`
          : null,
      },
    ];
  };

  const renderSingleBreakup = () => {
    return renderInnerUi({
      index: 0,
      name: parentEnquiries?.name,
      relationshipName: null,
      enquiryId: parentEnquiries?.enquiryId ?? 'NA',
      pbMatrixLeadId: parentEnquiries?.pbMatrixLeadId || 'NA',
      list: createPremList({
        basicPremium: planData?.basicPremium?.id,
        vat: planData?.tax?.id,
        addonPremium: planData?.addonPremium?.id,
        insurerCharges: planData?.insurerCharges?.id,
        insurerDiscount: planData?.insurerDiscount?.id,
      }),
    });
  };

  return (
    <>
      {isDetailsPopVisible && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={isDetailsPopVisible}
          onRequestClose={() => setIsDetailsPopVisible(false)}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <TouchableOpacity onPress={() => setIsDetailsPopVisible(false)}>
              <Image
                style={style.halfmodalCloseIcon}
                resizeMode="contain"
                source={Icons.IC_CLOSEBLACK}
              />
            </TouchableOpacity>
            <View style={style.detailsContainer}>
              <ScrollView indicatorStyle={isDarkMode ? 'white' : 'black'}>
                {planData?.membersBreakup?.length > 1
                  ? renderMemberBreakup()
                  : renderSingleBreakup()}
                <View style={style.amountPayableBottomSection}>
                  <Text style={style.amountPayableText}>
                    {Strings.AMOUNT_PAYABLE}
                  </Text>
                  <Text style={style.amountPayableText}>
                    {`${planData?.payableAmount?.unit} ${planData?.payableAmount?.value}`}
                  </Text>
                </View>
              </ScrollView>
            </View>
          </SafeAreaView>
        </Modal>
      )}
    </>
  );
};

export default DetailsModal;
