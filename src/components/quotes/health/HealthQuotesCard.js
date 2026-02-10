import React, { useState, memo } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';

import MemberBreakup from './MemberBreakup';
import { styles } from './HealthQuotesCardStyles';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import { showHideDetails } from '../actions/QuoteActions.js';
import FormatUtils from '../../../utilities/FormatUtils.js';
import CoverageType from '../coverage/CoverageType';
import WhatWeLoveAndKnow from './whatWeLoveAndKnow/WhatWeLoveAndKnow';
import { FeaturesWithPlanDetails } from './features/Features';
import CoPayments from './coPayments/CoPayments';
import MemberAddOn from './addons/MemberAddOn';
import HealthComparePlan from './HealthComparePlan';
import PlanInformation from '../planInformation/PlanInformation.js';
import WarningMsg from './warningMsg/WarningMsg.js';
import QuoteCardLogoSection from './cardLogo/QuoteCardLogoSection.js';
import QuoteSelectionButton from '../selectionButton/QuoteSelectionButton.js';

const HealthQuotesCard = memo(({ quote }) => {
    const dispatch = useDispatch();

    const { enquiries, enquiryId, countryProductId, ipData, quotes, healthCopaymentData, healthOffers, healthFeatures, healthCoverageType } = useSelector((state) => state.quotesReducer);

    const { enquiry, selectedTab } = useQuotesAndEnquiriesContext();

    const { isIndianIp, isInternalIp } = ipData;

    // State for stack functionality
    const [morePLanClicked, setMorePLanClicked] = useState(false);

    // State for local filters (copayments and subTpa) - used for quote filtering
    const [localCoPayments, setLocalCoPayments] = useState(new Map());
    const [localSubTpa, setLocalSubTpa] = useState(new Map());

    const {
        discountedPremium,
        tax,
        stackQuotes,
        isStacked,
        planId,
        isRenewal,
        offers,
        membersBreakup,
        limits,
        providerId,
        paymentFrequencyId,
        addons,
        isClaimAssurance,
        isEligibleForScrapping,
        referral,
        referalMessage,
        isSukoonReferral,
        tabs,
        tabsUrl,
        paymentFrequency,
        badge2,
        voucher,
    } = quote || {};
    // Referral message logic - for health journeys only
    let showReferralMsg = false;
    let ReferralMsgs = '';

    // For health journeys
    ReferralMsgs = quote?.referalMessage;
    showReferralMsg = quote?.referral?.isReferral && ReferralMsgs !== '';
    const price = (discountedPremium?.id || 0) + (tax?.id || 0);

    // Handler for toggling quotes stack (More Plans functionality)
    const toggleQuotesStack = (planId = '') => {
        setMorePLanClicked(!morePLanClicked);
        const currentPlanId = planId ? planId : quote.planId;
        // Note: In QuotesV2, we might need to implement handleStackPlanId differently
        // For now, we'll just toggle the local state
    };

    // Handler for showing/hiding features details
    const handleShowAllFeatures = (e, quote) => {
        let planId = countryProductId === 3 ? `${quote.planId}_${quote.copaymentGroupId}` : quote.planId;
        dispatch(showHideDetails(planId, 2));
    };

    // Handler for setting local filter in enquiry (copayments)
    const setLocalFilterInEnquiry = (key, value) => {
        setLocalCoPayments(prev => {
            const newMap = new Map(prev);
            newMap.set(key, value);
            return newMap;
        });
    };

    // Handler for setting local subTpa filter in enquiry
    const setLocalSubTpaInEnquiry = (key, value) => {
        setLocalSubTpa(prev => {
            const newMap = new Map(prev);
            newMap.set(key, value);
            return newMap;
        });
    };

    const renderInnerQuote = (quoteToRender = quote) => {
        let whatWeLove = null;
        let whatYouKnow = null;
        let isAddonsAvailable = Array.isArray(quoteToRender.membersBreakup) ? quoteToRender.membersBreakup?.some(({ addons }) => addons.length > 0) : false;
        const buttonText =
            quoteToRender.discountedPremium && quoteToRender.discountedPremium.value !== 0 ? `${quoteToRender.discountedPremium.unit} ${FormatUtils.formatNumber((quoteToRender.discountedPremium?.id || 0) + (quoteToRender.tax?.id || 0))} ${quoteToRender.paymentFrequency.unit}` : 'Apply';

        if (quoteToRender.offers && quoteToRender.offers.length) {
            quoteToRender.offers.forEach(({ id, description }) => {
                if (id == 1) {
                    whatYouKnow = description;
                } else if (id == 2) {
                    whatWeLove = description;
                }
            });
        }

        // Use healthOffers from Redux for Health V2 journey (same as old health components)
        if (healthOffers && healthOffers.length) {
            // Filter healthOffers by planId to get offers specific to this plan
            const planSpecificOffers = healthOffers.filter(offer => offer.planId == quoteToRender.planId);
            planSpecificOffers.forEach((offer) => {
                if (offer?.id == 2) {
                    whatWeLove = offer.description;
                }
                if (offer?.id == 1) {
                    whatYouKnow = offer.description;
                }
            });
        } else if (offers && offers.length) {
            offers.forEach(({ id, description }) => {
                if (id == 1) {
                    whatYouKnow = description;
                } else if (id == 2) {
                    whatWeLove = description;
                }
            });
        }

        // Check if features are available using master data
        const hasFeatures = healthFeatures && healthFeatures.length
            ? healthFeatures.filter(feature => feature.planId == quoteToRender.planId).length > 0
            : quoteToRender.offers?.length > 0;

        // Determine plan tag/badge text (e.g., "E CARE Blue", "Care Next")
        const planTag = quoteToRender.planName?.includes('Ecare') ? 'E CARE Blue' :
            quoteToRender.planName?.includes('Care Next') ? 'Care Next' :
                quoteToRender.planName?.toUpperCase() || '';

        // Check if quote has Clinic Only coverage type (coverageTypeId === 1)
        const [selectedCoverageType] = healthCoverageType?.filter(coverage => coverage.id === quoteToRender?.coverageTypeId) || [];
        const isClinicOnly = selectedCoverageType?.id === 1 || quoteToRender?.coverageTypeId === 1;

        return (
            <View style={[styles.cardRightInner, isAddonsAvailable && styles.onlyForCoverage]}>
                {/* Show CoverageType with badge UI for Clinic Only */}
                {isClinicOnly && <CoverageType quote={quoteToRender} />}

                {/* Exclusively for NRIs Badge - Top Left */}
                {quote.providerId == 94 && (
                    <LinearGradient
                        colors={['#ffefe0', '#fff', '#e3f0d6']}
                        locations={[0, 0.51, 1]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0.992, y: 0.956 }}
                        style={styles.ribbonContainer}
                    >
                        <Text style={styles.ribbonText}>Exclusively for NRIs</Text>
                    </LinearGradient>
                )}

                <View style={[
                    styles.cardMainProduct,
                    !![1228, 444, 446].includes(quoteToRender.planId) && !quoteToRender.isRenewal && styles.badgeSpace,
                ]}>
                    {/* Integration Badge - Top Right */}
                    {whatWeLove === 'Integration' && (
                        <View style={styles.integrationBadge}>
                            <Text style={styles.integrationBadgeText}>{whatWeLove}</Text>
                        </View>
                    )}
                    <View style={styles.mainProductFlex}>
                        <QuoteCardLogoSection quote={quoteToRender} selectedTab={selectedTab} />

                        {quoteToRender?.limits?.length ? quoteToRender?.limits?.map((limit) => (
                            <View key={limit.name} style={styles.metricItem}>
                                <PlanInformation
                                    planTitle={limit.name}
                                    planNumber={limit.value}
                                    USDValue={limit?.USDValue}
                                    classNameProp="health-quote-metric"
                                    classNameProp2="truncate-unset"
                                />
                            </View>
                        )) : null}
                    </View>
                    <View style={styles.featuresContainer}>
                        <FeaturesWithPlanDetails
                            title="Network"
                            features={
                                healthFeatures && healthFeatures.length
                                    ? healthFeatures.filter(feature => feature.planId == quoteToRender.planId).filter((item) => !(item.id == 1 && item.description == 'Previous Insurer'))
                                    : quoteToRender.offers?.filter((item) => !(item.id == 1 && item.description == 'Previous Insurer'))
                            }
                            quote={quoteToRender}
                            setShowAllFeatures={handleShowAllFeatures}
                            setLocalSubTpaInEnquiry={setLocalSubTpaInEnquiry}
                        />

                        {/* Plan Type Tag/Badge */}
                        {planTag && (
                            quoteToRender.planName?.includes('Ecare') ? (
                                <LinearGradient
                                    colors={['#d1fbfd', '#eaf8f8', '#f1f7f7', '#d2fbfd']}
                                    locations={[0, 0.32, 0.67, 1]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 0, y: 1 }}
                                    style={styles.planTag}
                                >
                                    <Text style={styles.planTagText}>{planTag}</Text>
                                </LinearGradient>
                            ) : (
                                <View style={[
                                    styles.planTag,
                                    quoteToRender.planName?.includes('Care Next') && styles.planTagGreen,
                                ]}>
                                    <Text style={styles.planTagText}>{planTag}</Text>
                                </View>
                            )
                        )}
                    </View>
                </View>

                <View style={styles.mobileMiddleContainer}>
                    <View style={styles.copaySection}>
                        <View style={styles.copayComp}>
                            {healthCopaymentData && (
                                <CoPayments
                                    quote={quoteToRender}
                                    enquiryId={enquiryId}
                                    setLocalFilterInEnquiry={setLocalFilterInEnquiry}
                                    healthCopaymentData={healthCopaymentData}
                                    countryProductId={countryProductId}
                                />
                            )}
                        </View>
                    </View>
                    <View style={styles.addCompareBtn}>
                        <HealthComparePlan quote={quoteToRender} />
                        <View style={styles.priceButtonContainer}>
                            <MemberBreakup quote={quoteToRender} />
                            <QuoteSelectionButton quote={quoteToRender} />
                            {quoteToRender.membersBreakup && quoteToRender.membersBreakup.length > 0 && isAddonsAvailable && (
                        <MemberAddOn quote={quoteToRender} />
                    )}
                        </View>
                    </View>

                </View>

                {/* ===== mobile view ===== */}
                <WhatWeLoveAndKnow
                    whatWeLove={whatWeLove}
                    whatYouKnow={whatYouKnow}
                />
                {quoteToRender.badge2?.[0] && <WarningMsg message={quoteToRender.badge2[0]} />}
            </View>
        );
    };

    const renderRightCard = () => (
        <View style={[
            styles.cardA,
            styles.cardRightContainer,
            ((stackQuotes && stackQuotes.length > 0) || !isStacked) ? null : styles.subCardA,
        ]}>
            <View style={styles.cardRightInn}>
                {renderInnerQuote()}
                {stackQuotes && stackQuotes.length > 0 && !morePLanClicked && (
                    <TouchableOpacity
                        style={styles.btnViewPlanBottom}
                        onPress={() => toggleQuotesStack()}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.moreTextWeb}>{`View ${stackQuotes.length} More Plans`}</Text>
                        <Icon name="chevron-down" size={16} color="#2563eb" style={styles.dropArrowIcon} />
                    </TouchableOpacity>
                )}
                {quote && quote.isLastStacked && (
                    <TouchableOpacity
                        style={[styles.hidePlans, styles.btnViewPlanBottom]}
                        onPress={() => toggleQuotesStack(quote.parentStackPlanId)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.hidePlansText}>Hide Plans</Text>
                        <Icon name="chevron-up" size={16} color="#2563eb" style={styles.dropArrowIcon} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.cardLrContainer}>
            <ScrollView style={styles.cardRightView} showsVerticalScrollIndicator={false}>
                {renderRightCard()}
                {/* Render stacked quotes when more plans is clicked */}
                {morePLanClicked && stackQuotes && stackQuotes.length > 0 &&
                    stackQuotes.map((stackedQuote, index) => (
                        <View key={stackedQuote.planId || index} style={[styles.cardA, styles.cardRightContainer, styles.subCardA]}>
                            <View style={styles.cardRightInn}>
                                {renderInnerQuote(stackedQuote)}
                                {stackedQuote.isLastStacked && (
                                    <TouchableOpacity
                                        style={[styles.hidePlans, styles.btnViewPlanBottom]}
                                        onPress={() => toggleQuotesStack(stackedQuote.parentStackPlanId)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={styles.hidePlansText}>Hide Plans</Text>
                                        <Icon name="chevron-up" size={14} color="#2563eb" style={styles.dropArrowIcon} />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    ))
                }
            </ScrollView>
        </View>
    );
});



export default HealthQuotesCard;
