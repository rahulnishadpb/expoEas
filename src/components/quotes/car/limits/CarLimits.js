import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { connect } from "react-redux";
import Icons from "../../../../utilities/IconsV2";
import ValidationUtils from "../../../../utilities/ValidationUtils";
import CarIdvLoaderPopup from "../carIdvLoader/CarIdvLoaderPopup.js";
import { togglerCarValue } from "../../actions/QuoteActions.js";
import { styles } from "./CarLimitsStyle.js";

const CAR_VALUE_TOOLTIP =
  "It is the current valuation of the vehicle in the market. It is the maximum amount of compensation you can claim from the insurance company in the event of the complete loss of a vehicle due to an accident.";
const EXCESS_AMOUNT_TOOLTIP =
  "The amount payable by you in the event of an at-fault claim or when there is no third party available (typically a fixed amount or percentage specified by the Insurer in the policy).";
const CAR_VALUE = 5;

function CarLimits(props) {
  const [isCarIdvLoaderPopup, setCarIdvLoaderPopup] = useState(false);
  
  /**
   * clickValueHandler function to toggle slider when opened from HealthQuote CarValue(AED).
   * handled by reducer function toggleCarValue.
   */
  function clickValueHandler(type) {
    const isCarJourney = props.countryProductId === 1;
    const isTermJourney = props.countryProductId === 5 || props.countryProductId === 6 || props.countryProductId === 14;
    
    if (isCarJourney && type == CAR_VALUE && props.progress < 70) {
      changeCarIdvLoaderStatus(true);
      setTimeout(() => {
        changeCarIdvLoaderStatus(false);
      }, 1800);
    } else {
      if (!isTermJourney) props.togglerCarValue(type);
    }
  }

  function changeCarIdvLoaderStatus(status) {
    setCarIdvLoaderPopup(status);
  }

  // Determine journey type from countryProductId
  const isCarJourney = props.countryProductId === 1;
  const isTravelJourney = props.countryProductId === 2;
  const isInvestmentJourney = props.countryProductId === 4;
  const isTermJourney = props.countryProductId === 5 || props.countryProductId === 6 || props.countryProductId === 14;

  let limits = props.limits;
  if (limits?.length && (isTravelJourney || isInvestmentJourney)) {
    limits = limits.slice(-3);
  } else if (limits?.length && !isTermJourney) {
    limits = limits.slice(-2);
  }
  if (isCarJourney && limits?.length) {
    limits = limits.slice(0, 1);
  }

  return limits ? (
    <View>
      {limits.map((limit, index) => {
        return (
          <View key={index} style={styles.carDualContainer}>
            <View style={styles.cardCarValue}>
              <Text style={styles.limitName}>{limit.name}</Text>
            </View>
            {!props.isValueLoading && (
              <View style={styles.valWithEdit}>
                <View style={styles.valEditCar}>
                  <Text style={styles.limitValue}>{limit.value}</Text>
                  {limit.name === "Car Value (AED)" && (props.isRenewal && !props.isInternalIp ? false : true) && (
                    <View>
                      <TouchableOpacity 
                        style={styles.editButton}
                        onPress={() => clickValueHandler(CAR_VALUE)}
                        activeOpacity={0.7}
                      >
                        <Image 
                          source={Icons.IC_PEN} 
                          style={styles.editIcon}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                      {props.isInternalIp && limit.minIdv && limit.maxIdv && (
                        <Text style={styles.subMax}>
                          {`Min ${ValidationUtils.addCommaInString(limit.minIdv)}`} -{" "}
                          {`Max ${ValidationUtils.addCommaInString(limit.maxIdv)}`}
                        </Text>
                      )}
                    </View>
                  )}
                </View>
              </View>
            )}
          </View>
        );
      })}
      {isCarJourney && isCarIdvLoaderPopup && (
        <View style={styles.prodInfoLoader}>
          <CarIdvLoaderPopup
            showLoaderPopup={isCarIdvLoaderPopup}
            closePopup={changeCarIdvLoaderStatus}
          />
        </View>
      )}
    </View>
  ) : (
    <Text style={styles.notAvailableText}>Not Available</Text>
  );
}

const mapStateToProps = (state) => ({
  toggleCarValue: state.quotesReducer.toggleCarValue,
  countryProductId: state.quotesReducer.countryProductId,
});

export default connect(mapStateToProps, { togglerCarValue })(CarLimits);
