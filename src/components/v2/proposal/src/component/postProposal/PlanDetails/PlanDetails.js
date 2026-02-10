import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import { getPolicyPremium } from '../../../lib/utils';
import UpdateWhatsapp from '../../updateWhatsapp/UpdateWhatsapp';
import AddonInfo from '../../Addons/AddonInfo';
import MaturityCard from '../../maturityCard/MaturityCard';
import { Image, Text, View } from 'react-native';
import createStyles from './style';
import Icon from 'react-native-vector-icons/FontAwesome';

function PlanDetails({ planData, enquiry, isEnquiryLoading }) {
  const style = useMemo(() => createStyles(), []);
  const {
    providerLogo,
    planName,
    providerName,
    limits = {},
    planId = null,
    maturityValue = null,
    addonPremium,
    addons,
  } = planData;

  const { pbMatrixLeadId, countryProductId } = enquiry;
  return (
    <>
      <View style={style.cardContainer}>
      <View style={style.cardContent}>
        <View style={style.header}>
          <Image source={{ uri: providerLogo }} style={style.logo} />
          <View style={style.headerText}>
            <Text style={style.providerName}>{providerName}</Text>
            <Text style={style.planName}>{planName}</Text>
            <Text style={style.refNo}>Reference No. {pbMatrixLeadId}</Text>
          </View>
        </View>

        <View style={style.limitsSection}>
          {limits.map(({ name, value }, index) => (
            <View key={index} style={style.limitRow}>
              <Text style={style.limitName}>{name}</Text>
              <Text style={style.limitValue}>{value}</Text>
            </View>
          ))}

          <PolicyPremium planData={planData} countryProductId={countryProductId} />
        </View>
      </View>

      <View style={style.footer}>
        {!isEnquiryLoading && enquiry?.altMobileNumber && (
          <UpdateWhatsapp
            altMobileNumber={enquiry.altMobileNumber}
            isWhatsappEnabled={enquiry.isWhatsappEnabled}
          />
        )}

        <View style={style.amountRow}>
          <View style={style.amountPill}>
            <Icon name="check-circle" size={16} color={style.checkCircleIconColor} style={{ marginRight: 6 }} />
            <Text style={style.amountTextLabel}>Amount Payable</Text>
            <Text style={style.amountText}> AED {planData?.totalPremium?.toFixed(2)}</Text>
          </View>
        </View>

        {!!addons?.length && (
          <AddonInfo
            addons={addons}
            addonPremium={addonPremium}
            countryProductId={countryProductId}
            planId={planId}
          />
        )}

        {maturityValue && <MaturityCard maturityInfo={maturityValue} />}
      </View>
    </View>

    </>
  )
}

export default PlanDetails;

function PolicyPremium({ planData, countryProductId }) {
  const {
    paidAmount = null,
    payableAmount,
    paymentFrequency,
    pbDiscount = null,
  } = planData;
  const style = useMemo(() => createStyles(), []);
  let policyPremium =
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3
      ? paidAmount?.id > 0 ?
        `${paidAmount.unit} ${paidAmount?.value}`
        : `${payableAmount.unit} ${(payableAmount?.id + pbDiscount?.id || 0).toFixed(2)}`
      : getPolicyPremium(planData, countryProductId)


  return (
    <View style={style.policyPremiumContainer}>
      <Text style={style.limitName}>Policy Premium</Text>
      <View style={style.policyPremiumValueContainer}>
        <Text style={style.limitValue}>{policyPremium}</Text>
        {
          paymentFrequency?.unit &&
          <Text style={style.paymentFrequencyText}>{paymentFrequency.unit}</Text>
        }
      </View>
    </View>
  )
}

