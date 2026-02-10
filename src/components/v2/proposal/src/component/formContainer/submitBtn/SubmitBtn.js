import React, { useRef, useState, useMemo } from 'react'
import { useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS, PROD_HOST } from '../../../lib/constant';
import ErrorMsg from '../../errorMsg/ErrorMsg';
import PremiumSummary from '../../rightSection/premiumSummary/PremiumSummary';
import TotalPremium from '../../rightSection/totalPremium/TotalPremium';
import EmailBtn from '../emailButton/EmailBtn';
import { Image, Text, View, Button, TouchableOpacity } from 'react-native';
import Configs from '../../../../../../../api/Configs';
import createStyles from './style';
import Icon from 'react-native-vector-icons/MaterialIcons';

function SubmitBtn({ handleProceed, BtnText, formError, countryProductId, isBooked, isMagnum = null, showEmailBtn, emailBtnHandler }) {
  const styles = useMemo(() => createStyles(), []);
  
  const {
    plans,
    isPlanLoading,
  } = useSelector(state => state.enquiry);

  const [isPremiumSummary, setPremiumSummary] = useState(false)
  const { discountedPremium, tax } = plans || {};


  function togglePremiumSummary() {
    setPremiumSummary(!isPremiumSummary)
  }

  const totalAmount = discountedPremium?.id + (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? tax?.id : 0);
  const footer = !!totalAmount ? 'Total Premium' : 'Plan Summary';
  const isProdEnv = Configs.ENV === 'prod';

  return (
    <>
      <View style={styles.submitBtnContainer}>
        <View>
          {!isBooked && 
            <TouchableOpacity onPress={togglePremiumSummary}>
              <View style={styles.premiumSummaryRow}>
                <Text style={styles.TxtCls}>{footer}</Text>
                <View style={styles.arrowCircleContainer}>
                  <View style={styles.arrowCircle}>
                    <Icon
                      name={true ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                      size={16}
                      color={styles.arrowIconColor}
                    />
                  </View>
                </View>
              </View>
              <View>
                {
                  !isPlanLoading
                  && !!plans
                  && totalAmount > 0 && (countryProductId == 3 ? !plans?.showPriceOnRequest : true)
                  && <TotalPremium
                    plan={plans}
                    countryProductID={countryProductId}
                    isCustomView={countryProductId === 3}
                    hideLabel={true}
                    customStyle={styles.totalPremiumContainer}
                  />
                }
              </View>
            </TouchableOpacity>
          }
        </View>
        <View style={styles.rightSection}>
          {formError && <ErrorMsg msg={formError} />}
          {showEmailBtn && <EmailBtn handleProceed={emailBtnHandler} BtnLabel={"Send Email"} />}
          {
            !isMagnum &&
            <TouchableOpacity
              onPress={() => handleProceed()}
              disabled={(showEmailBtn && isProdEnv) ? true : false}
            >
              <View style={styles.proceedBtnCntr}>
                <Text style={styles.proceedBtnText}>{BtnText?.toString()}</Text>
              </View>
            </TouchableOpacity>
          }
        </View>
      </View>
      {
        isPremiumSummary &&
        <PremiumSummary
          planData={plans}
          handlePlanSummaryDisplay={togglePremiumSummary}
        />

      }
    </>
  )
}

export default SubmitBtn
