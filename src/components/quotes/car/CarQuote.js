import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import FormatUtils from '../../../utilities/FormatUtils.js';
import WarningMsg from '../health/warningMsg/WarningMsg.js';
import { setAddOns, togglerCarValue } from '../actions/QuoteActions.js';
import PlanSelectionProvider from '../selectionButton/PlanSelectionProvider.js';
import QuoteSelectionButton from '../selectionButton/QuoteSelectionButton.js';
import CarAddons from './addons/CarAddons.js';
import CarFeatures from './features/CarFeatures.js';
import CarCompareUi from './compare/CarCompareUi.js';
import BadgeSheild from './badge/BadgeSheild.js';
import ClaimAssurance from './claimAssurance/ClaimAssurance.js';
import Icons from '../../../utilities/IconsV2.js';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage.js';
import SvgImage from '../../../common/v2/image/SvgImage.js';
import PlanNameLink from './selection/PlanNameLink.js';
import { styles } from './CarQuoteStyle.js';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage.js';


const CAR_VALUE = 5;

const CarQuote = ({ quote }) => {
    const dispatch = useDispatch();
    const _setAddOns = (data) => dispatch(setAddOns(data));
    const _togglerCarValue = (type) => dispatch(togglerCarValue(type));
    const { enquiries, enquiryId, countryProductId, ipData, addOns } = useSelector((state) => state.quotesReducer);
    const { getQuotesData } = useQuotesAndEnquiriesContext();

    const { isInternalIp } = ipData;

    const {
        planId,
        isRenewal,
        offers,
        limits,
        addons,
        isClaimAssurance,
        selection,
        rating,
        providerLogo,
        badge2,
    } = quote || {};

    const features = offers?.filter((item) => !(item.id === 1 && item.description === 'Previous Insurer'));

    // Check for Oriental insurer and Renewal_CJ utm_source
    const isOrientalInsurer = enquiries?.[0]?.previousInsurer?.id === 10;
    const isRenewalCj = enquiries?.[0]?.utmSource === 'Renewal_CJ';
    const shouldShowExclusive = isRenewalCj && isOrientalInsurer;
    const carValueLimit = limits?.find(limit => limit.name === 'Car Value (AED)');
    const carValue = carValueLimit?.value || '';
    const minIdv = carValueLimit?.minIdv || '';
    const maxIdv = carValueLimit?.maxIdv || '';

    const hasRatingShadow = rating && rating !== 'A-';

    return (
        <View style={[
            styles.cardContainer,
            !!selection?.isIntegrated && isInternalIp && styles.integratedBorder,
            hasRatingShadow && styles.ratingShadow,
        ]}>
            <View style={styles.gridOuter}>
                {/* Rating - Absolutely positioned in top-left */}
                {rating && (
                    <View style={styles.ratingContainer}>
                        <Text style={styles.starIcon}>★</Text>
                        <Text style={styles.ratingText}>{rating}</Text>
                    </View>
                )}
                {/* Top Section: Logo, Plan Name with Arrow */}
                <View style={styles.topSection}>
                    <View style={styles.logoContainer}>
                        <CustomImage
                            source={{ uri: providerLogo }}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    <PlanNameLink quote={quote} style={styles.planNameContainer} />
                </View>

                {/* Badges Section */}
                <View style={styles.badgeContainer}>
                    <BadgeSheild quote={quote} />
                    {isClaimAssurance ? <ClaimAssurance quote={quote} /> : null}
                </View>

                {/* Car Value Section */}
                {carValueLimit && (
                    <View style={styles.carValueSection}>
                        <View style={styles.carValueLeft}>
                            <Text style={styles.carValueLabel}>Car Value (Đ)</Text>
                            <View style={styles.carValueRight}>
                            <View style={styles.carValueRow}>
                                <Text style={styles.carValueText}>{carValue}</Text>
                                {isRenewal && !isInternalIp ? null : (
                                    <TouchableOpacity
                                        style={styles.editButton}
                                        activeOpacity={0.7}
                                        onPress={() => _togglerCarValue(CAR_VALUE)}
                                    >
                                        <SvgImage
                                            url="https://cdnqa.policybazaar.ae/quote/new/src/assets/images/edit-icon.svg"
                                            width={14}
                                            height={14}
                                        />
                                    </TouchableOpacity>
                                )}
                                {minIdv && maxIdv && (
                                    <Text style={styles.minMaxText}>
                                        Min {FormatUtils.formatNumber(minIdv)} - Max {FormatUtils.formatNumber(maxIdv)}
                                    </Text>
                                )}
                            </View>
                            </View>
                        </View>
                        <View style={styles.carCompareContainer}>
                            <PlanSelectionProvider quote={quote}>
                                <CarCompareUi quote={quote} />
                            </PlanSelectionProvider>
                        </View>
                    </View>
                )}

                {/* Features Section */}
                <View style={styles.featuresContainer}>
                    <CarFeatures features={features} />
                </View>

                {/* Addons and Button Section */}
                <View style={styles.footer}>
                    <View style={styles.addonsRow}>
                        <CarAddons
                            addons={addons}
                            enquiryAddOns={addOns}
                            enquiryId={enquiryId}
                            enquiries={enquiries}
                            setAddOns={_setAddOns}
                            countryProductId={countryProductId}
                            getQuotes={getQuotesData}
                            quote={quote}
                        />
                        <PlanSelectionProvider quote={quote}>
                            <QuoteSelectionButton quote={quote} />
                        </PlanSelectionProvider>
                    </View>
                </View>

                {/* Bottom Section: Renewal/Quote ID */}
                <View style={styles.renewalContainer}>
                    <Text style={styles.renewalText}>
                        {isRenewal ? (shouldShowExclusive ? 'Exclusive' : 'Your renewal') : null}
                        {selection?.insurerReferenceNo && `Quote ID: ${selection?.insurerReferenceNo}`}
                        {[1228, 444, 446].includes(planId) ? (
                            planId !== 1228 ? (
                                'Upto AED 2,000 worth of savings'
                            ) : (
                                'Exclusively on Policybazaar'
                            )
                        ) : null}
                    </Text>
                </View>
                {badge2?.[0] && <WarningMsg message={badge2[0]} />}
            </View>
        </View>
    );
};

export default CarQuote;
