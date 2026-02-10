import React, { memo, useMemo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import styles from './HomeQuotesCardStyle';
import SelectionProvider, { useSelectionContext } from '../selectionButton/PlanSelectionProvider';
import FormatUtils from '../../../utilities/FormatUtils';
import WithPlanDetails from '../hoc/WithPlanDetails';

const HomeQuotesCard = memo((props) => {
    const { quote } = props;

    const {
        providerLogo,
        providerName,
        features = [],
        limits = [],
        discountedPremium,
        tax,
        paymentFrequency,
        referral,
        showPriceOnRequest,
        offers = [],
        tabs,
        planId,
        copaymentGroupId,
    } = quote || {};

    // Get top features from the quote
    const topFeatures = useMemo(() => {
        if (features && features.length > 0) {
            return features.slice(0, 6);
        }
        return [];
    }, [features]);

    // Calculate price
    const price = useMemo(() => {
        if (discountedPremium && discountedPremium.id !== 0) {
            return discountedPremium.id + (tax?.id || 0);
        }
        return 0;
    }, [discountedPremium, tax]);

    // Determine if price on request
    const isPriceOnRequest = referral?.isReferral || showPriceOnRequest;

    // Button text logic
    const buttonText = useMemo(() => {
        if (isPriceOnRequest) {
            return 'Get Quote';
        }
        if (discountedPremium && discountedPremium.value !== 0) {
            return `${discountedPremium.unit} ${FormatUtils.formatNumber(price)} ${paymentFrequency?.unit || ''}`;
        }
        return 'Get Quote';
    }, [isPriceOnRequest, discountedPremium, price, paymentFrequency]);

    // Get offer description if available
    const offerDescription = offers?.[0]?.description;

    // Plan ID with copayment group
    const plan_coPaymentGroupId = copaymentGroupId
        ? `${planId}_${copaymentGroupId}`
        : `${planId}`;

    return (
        <View style={styles.cardContainer}>
            {/* Offer Banner */}
            {offerDescription && (
                <View style={styles.offerBanner}>
                    <Text style={styles.offerText} numberOfLines={2}>{offerDescription}</Text>
                </View>
            )}

            <View style={styles.cardContent}>
                {/* Header Section - Logo and Plan Name */}
                <View style={styles.headerSection}>
                    <View style={styles.logoContainer}>
                        <Image
                            style={styles.providerLogo}
                            source={{ uri: providerLogo }}
                            resizeMode="contain"
                        />
                    </View>
                    <View style={styles.planInfoContainer}>
                        <Text style={styles.providerNameText} numberOfLines={2}>{providerName}</Text>
                    </View>
                </View>

                {/* Plan Details Section */}
                <View style={styles.planDetailsSection}>
                    {limits?.map((limit, index) => (
                        <View key={limit?.name || index} style={styles.limitRow}>
                            <Text style={styles.limitLabel} numberOfLines={2}>{limit?.name}</Text>
                            <Text style={styles.limitValue} numberOfLines={2}>{limit?.value}</Text>
                        </View>
                    ))}
                </View>

                {/* Top Features Section */}
                <View style={styles.featuresSection}>
                    <View style={styles.featuresHeader}>
                        <Text style={styles.featuresTitle}>Top Features</Text>
                        <HomeInsurancePlanDetails
                            quote={quote}
                            tabs={tabs}
                            planId={plan_coPaymentGroupId}
                        />
                    </View>
                    <View style={styles.featuresList}>
                        {topFeatures.map((feature, index) => (
                            <View key={feature?.name || index} style={styles.featureItem}>
                                <View style={styles.checkIconContainer}>
                                    <Icon name="check" size={10} color="#fff" />
                                </View>
                                <Text style={styles.featureText} numberOfLines={2}>{feature?.name || feature?.title}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Action Section - Get Quote Button */}
                <View style={styles.actionSection}>
                    <SelectionProvider quote={quote}>
                        <HomeGetQuoteButton buttonText={buttonText} />
                    </SelectionProvider>
                </View>
            </View>
        </View>
    );
});

// Custom Get Quote Button Component
const HomeGetQuoteButton = ({ buttonText }) => {
    const selectionContext = useSelectionContext();
    const { proceedHandler } = selectionContext || {};

    const handlePress = () => {
        if (proceedHandler) {
            proceedHandler();
        }
    };

    return (
        <TouchableOpacity
            style={styles.getQuoteButton}
            onPress={handlePress}
            activeOpacity={0.8}
        >
            <Text style={styles.getQuoteButtonText}>{buttonText}</Text>
        </TouchableOpacity>
    );
};

// Plan Details Component with circle arrow icon
const PlanDetailsComponent = ({ quote, tabs, planId, handlePlanDetails }) => {
    return (
        <TouchableOpacity
            style={styles.planDetailsButton}
            onPress={() => handlePlanDetails(quote)}
            activeOpacity={0.7}
        >
            <Text style={styles.planDetailsText}>Plan Details</Text>
            <View style={styles.planDetailsIcon}>
                <Icon name="chevron-right" size={12} color="#FFFFFF" />
            </View>
        </TouchableOpacity>
    );
};

const HomeInsurancePlanDetails = WithPlanDetails(PlanDetailsComponent);

HomeQuotesCard.displayName = 'HomeQuotesCard';

export default HomeQuotesCard;
