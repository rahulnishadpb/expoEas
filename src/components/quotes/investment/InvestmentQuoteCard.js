import React, { memo } from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import CurrentStrategy from '../currentStrategy/CurrentStrategy';
import PlanInformation from '../planInformation/PlanInformation';
import SelectionButton from '../selectionButton/SelectionButton';
import PlanSelectionProvider from '../selectionButton/PlanSelectionProvider';
import { styles } from './InvestmentQuoteCardStyles';
import FormatUtils from '../../../utilities/FormatUtils';
import Strings from '../../../utilities/Strings';
import { YOUR_STRATEGY, LIMIT_AED, LUMSUM, RETURNS, PLAN_DETAILS } from '../../../utilities/Constants';
import Icons from '../../../utilities/IconsV2';
import KeyFeatures from './keyFeatures/KeyFeatures';
import SumInsured from './SumInsured/SumInsured';
import withPlanDetails from '../hoc/WithPlanDetails';

const InvestmentQuoteCard = memo((props) => {
    const { quote } = props;
    const { providerLogo, planName, planTypeDetail, features, allocationStrategy, limits, maturityValue, providerId, planId, riskType } = quote || {};
    const { displayName } = planTypeDetail || {};
    const { rate, unit, value, USDRate, AEDToUSDRate } = maturityValue || {};

    const isZurichFutura = quote?.providerId === 54 && quote?.planId === 1791;
    const isLimitHasSumInsuredKey = limits?.some(limit => limit.name === LIMIT_AED);
    const usdIllustratedValue = FormatUtils.formatter.format(USDRate * AEDToUSDRate);

    const isEnable = {
        'STRATEGY': allocationStrategy?.length > 0,
        'KEY_FEATURES': !allocationStrategy?.length > 0 && features?.length > 0,
        'SUM_INSURED': isLimitHasSumInsuredKey,
    };

    const buttonText = (providerId === 64 || isZurichFutura) ? Strings.GET_ILLUSTRATION : Strings.KNOW_MORE;

    return (
        <View style={styles.cardDetailMain}>
            <View style={styles.cardPlan}>
                <View style={styles.badgeTop}>
                    <View style={styles.investmentBadgeContainer}>
                        <View style={styles.investmentBadgeTriangle} />
                        <View style={styles.investmentBadgeBody}>
                            <Text style={styles.investmentBadgeText}>{displayName}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.headerSection}>
                    <View style={styles.logoAndNameContainer}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={{ uri: providerLogo }}
                                style={styles.logoImage}
                                resizeMode="contain"
                            />
                        </View>
                        <Text style={styles.planNameText}>{planName}</Text>
                    </View>
                    <View style={styles.illustrationBlock}>
                        <PlanSelectionProvider quote={quote}>
                            <SelectionButton text={buttonText} className="investment-quote-button" />
                        </PlanSelectionProvider>
                    </View>
                </View>
                <View style={styles.infoSection}>
                    <View style={styles.returnsBlock}>
                        <PlanInformation
                            planTitle={providerId === 64 && planId === 2371 ? '2 Yr Returns' : RETURNS}
                            planNumber={rate}
                            classNameProp="investment-quote-card"
                            riskType={riskType}
                        />
                    </View>
                    <View style={styles.lumpsumBlock}>
                        <PlanInformation
                            planTitle={LUMSUM}
                            illustratedValue={`${unit} ${value}`}
                            // year={year}
                            usdBadge={`≈USD ${usdIllustratedValue}`}
                            classNameProp="investment-quote-card-price-section"
                            // toolTipContent={info}
                        />
                    </View>
                </View>
                <View style={styles.cardMultiComponent}>
                    <PlanSelectionProvider quote={quote}>
                        {isEnable.STRATEGY && <CurrentStrategy
                            title={YOUR_STRATEGY}
                            toolBoxIcon={Icons.IC_INFORMATION}
                            quote={quote}
                        />}
                    </PlanSelectionProvider>

                    <View style={styles.sectionKeyfeature}>
                        <PlanSelectionProvider quote={quote}>
                            {isEnable.KEY_FEATURES && (
                                <KeyFeatures features={features} quote={quote} />
                            )}
                        </PlanSelectionProvider>

                        {isEnable.SUM_INSURED && <SumInsured quote={quote} />}
                    </View>
                </View>
            </View>
                <InvestmentPlanDetailsFooter quote={quote} features={features} />
        </View>
    );
});

// Custom PlanDetails component for InvestmentQuoteCard
const InvestmentPlanDetailsComponent = ({ quote, features, handleDetailsButtonClick }) => {
    const handlePress = () => {
        if (handleDetailsButtonClick) {
            handleDetailsButtonClick(quote, PLAN_DETAILS);
        }
    };

    return (
        <View style={styles.planDetailsFooter}>
            <TouchableOpacity
                style={styles.investmentPlanDetailsButton}
                onPress={handlePress}
                activeOpacity={0.8}
            >
                <Text style={styles.investmentPlanDetailsText}>Plan Details</Text>
                <View style={styles.investmentPlanDetailsIcon}>
                    <Text style={styles.investmentPlanDetailsChevron}>›</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
};

const InvestmentPlanDetailsFooter = withPlanDetails(InvestmentPlanDetailsComponent);

export default InvestmentQuoteCard;
