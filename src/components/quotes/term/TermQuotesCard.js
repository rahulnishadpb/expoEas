import React, { useEffect, useState, useMemo, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { View, Text } from 'react-native';
import ValidationUtils from '../../../utilities/ValidationUtils';
import { COUNTRY_PRODUCT_IDS, ILLUSTRATION, KNOW_MORE, LIMIT_AED, YOUR_STRATEGY } from '../../../utilities/Constants';
import { setAddOns, setEnquiries } from '../actions/QuoteActions';
import { findEnquiry } from '../../../utilities/QuoteUtils';
import { submitAddOnsAPI } from '../actions/filterPopupActions';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import useToggle from '../../../hooks/useToggle.hook.js';
import styles from './TermQuotesCardStyle';
import PlanInformation from '../planInformation/PlanInformation';
import PlanLogoSection from '../planLogoSection/PlanLogoSection';
import SelectionProvider from '../selectionButton/PlanSelectionProvider';
import TermInclusion from './inclusion/TermInclusion';
import PlanDetails from '../planDetail/PlanDetails.js';
import Badge from '../badge/Badge.js';
import PlanAddons from '../addons/PlanAddons.js';
import { TermPartnersInfo } from './certificate/TermPartnersInfo';
import { TermPartnerCertificatePopup } from './certificate/TermPartnerCertificatePopup';
import SaveUpto from '../saveUptp/SaveUpto.js';
import StorageKeys from '../../../utilities/keys/StorageKeys.js';
import StorageUtils from '../../../utilities/StorageUtils.js';
import PlanActionBar from './PlanActionBar.js';
import CurrentStrategy from '../currentStrategy/CurrentStrategy.js';
import Icons from '../../../utilities/IconsV2.js';
import ComparePlan from '../compare/ComparePlan.js';
import QuoteButton from './quoteButton/QuoteButton.js';

// import ShortListedComponentV2 from '../ShortListedComponentV2/ShortListedComponentV2.js'; //TODO - will not do this for now


const TermQuotesCard = memo((props) => {

    const { quote, countryProductId } = props;
    const { enquiryId, enquiries } = useSelector(state => state.quotesReducer);
    const enquiry = findEnquiry(enquiries, enquiryId);
    const dispatch = useDispatch();
    const { providerLogo, planName, features, allocationStrategy, limits, providerId, isPayTermAvailable, effectiveSaving } = quote || {};

    const isLimitHasSumInsuredKey = useMemo(() =>
        limits?.some(limit => limit.name === LIMIT_AED),
        [limits]
    );

    const [showTermAddOns, setShowTermAddOns] = useState(false);
    const [insurerPartner, setInsurerPartnerObj] = useState({});
    const [comparePlans, setComparePlans] = useState([]);
    const [newPlans, setNewPlans] = useState(null);
    const [hideCompare, setHideCompare] = useState(false);
    const [toggleCertificate, showCertificatePopup] = useToggle(false);

    const { getQuotesData } = useQuotesAndEnquiriesContext();

    const isEnable = useMemo(() => ({
        'STRATEGY': allocationStrategy?.length > 0,
        'KEY_FEATURES': !allocationStrategy?.length > 0 && quote?.tabs,
        'SUM_INSURED': isLimitHasSumInsuredKey,
        'SAVE_UPTO': isPayTermAvailable && !effectiveSaving && countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
    }), [allocationStrategy, isLimitHasSumInsuredKey, isPayTermAvailable, effectiveSaving, countryProductId]);

    const buttonText = useMemo(() =>
        providerId === 64 ? ILLUSTRATION : KNOW_MORE,
        [providerId]
    );

    const freeAddons = useMemo(() =>
        quote?.addons?.filter(addon => addon?.is_available && (addon.is_included)),
        [quote?.addons]
    );

    const plan_coPaymentGroupId = useMemo(() =>
        quote.copaymentGroupId ? `${quote.planId}_${quote.copaymentGroupId}` : `${quote.planId}`,
        [quote.copaymentGroupId, quote.planId]
    );

    const optionalAddons = useMemo(() =>
        quote?.addons?.filter(addon => {
            if (quote?.planId == '1641' && addon?.is_available && !addon.is_included && addon.premium == 0 && !addon.is_selected) {
                return true;
            } else if (addon?.is_available && !addon.is_included) {
                return true;
            }
        }),
        [quote?.addons, quote?.planId]
    );

    // let newPlans = null;
    // const { countryProductId, isValueLoading, isExternalIp, enquiry } = this.props;
    useEffect(() => {
        let newPlanData = null;
        if (comparePlans && comparePlans?.length) {
            newPlanData = comparePlans.find((plan) => plan.planId == quote.planId);
        }
        setNewPlans(newPlanData);
    }, [comparePlans]);

    const handleTermAddOns = () => setShowTermAddOns(!showTermAddOns);

    const handleToggleCertificate = (insurerPartnerObj) => {
        setInsurerPartnerObj(insurerPartnerObj);
        showCertificatePopup(!toggleCertificate);
    };

    const submitAddOns = (item, multiAddon = null, rootAdon) => {
        let filteredAddOns = enquiry?.addOns;
        //Show Loading skeleton
        // setLoadingStatus(true);

        if (rootAdon && multiAddon) {
            filteredAddOns = filteredAddOns.filter(
                (addon) => addon.addOnId != rootAdon.id
            );
        }

        // and then we click the muti addon and change cover/term value then again new api call will be made but same item object will come then we are checking if this item is not equal to currently selected item this will remove current item from current filtered addon

        if (item.is_selected) {
            let existingObj;
            if (multiAddon) {
                existingObj = filteredAddOns.find(
                    (obj) =>
                        obj.addOnId == item.id &&
                        ((ValidationUtils.checkValueExists(item.cover)
                            ? item.cover == multiAddon.cover
                            : true) ||
                            (item.cover == 0 && multiAddon.cover == null)) &&
                        (ValidationUtils.checkValueExists(item.term)
                            ? item.term == multiAddon.term
                            : true)
                );
            } else {
                existingObj = filteredAddOns.find((obj) => obj.addOnId == item.id);
            }

            if (existingObj) {
                filteredAddOns = filteredAddOns.filter(
                    (fillterObj) => fillterObj.addOnId != item.id
                );
            } else {
                if (multiAddon) {
                    existingObj = { ...existingObj, ...multiAddon };
                    const objIndex = _.findIndex(filteredAddOns, { addOnId: item.id });
                    filteredAddOns.splice(objIndex, 1);
                    filteredAddOns.push({ addOnId: item.id, ...multiAddon });
                }
            }
        } else {
            //select
            //include item.id from addons array
            if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5) {
                if (multiAddon) {
                    filteredAddOns.push({ addOnId: rootAdon?.id, ...multiAddon });
                } else {
                    filteredAddOns.push({ addOnId: item?.id, cover: item?.cover, term: item?.term });
                }
            } else {
                if (multiAddon) {
                    filteredAddOns.push({ addOnId: item?.id, ...multiAddon });
                } else {
                    filteredAddOns.push({ addOnId: item?.id });
                }
            }
        }

        //API for saving changes made to addons.
        submitAddOnsAPI(enquiryId, { addOns: filteredAddOns }).then(() => {
            dispatch(setAddOns(filteredAddOns));
            StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
            StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
            getQuotesData(enquiry);
            // change in plan Addons should reflect in globalAddons, Here we are updating addOns in store.
            const updated = enquiries.map((enquiry) => {
                return enquiry.enquiryId === enquiryId
                    ? { ...enquiry, addOns: filteredAddOns }
                    : enquiries;
            });
            dispatch(setEnquiries(updated));
        });
    };


    let integrationLable = false;

    // Check if instantIssuanceBadge has any text to display
    const hasInstantIssuanceBadge = !!quote?.isPayTermAvailable
        || (quote?.planId === 846 || quote?.planId === 889)
        || (quote?.isCriticalIllnessPlan && countryProductId === 5)
        || !!quote?.isPremiumReturn;

    return (
        <View style={styles.cardMain}>
            <View style={styles.cardInner}>
                {/* Header Badges - Instant Issuance and Global Insurance Company */}
                <View style={styles.headerBadges}>
                    {hasInstantIssuanceBadge && (
                        <View style={styles.instantIssuanceBadge}>
                            <View style={styles.badgeLeftTriangle} />
                            <View style={styles.badgeRightTriangle} />
                            {!!quote?.isPayTermAvailable && <Text style={styles.badgeText}>Limited Pay Term</Text>}
                            {(quote?.planId === 846 || quote?.planId === 889) && <Text style={styles.badgeText}>Instant Issuance</Text>}
                            {quote?.isCriticalIllnessPlan && countryProductId === 5 && <Text style={styles.badgeText}>Critical Illness</Text>}
                            {!!quote?.isPremiumReturn && <Text style={styles.badgeText}>Return of Premium</Text>}
                        </View>
                    )}
                    <View style={styles.globalInsuranceBadge}>
                        {quote?.offers?.length ? quote?.offers?.map((offer, index) => {
                            if (offer?.id == 2) {
                                integrationLable = true;
                                return null;
                            }
                            return <Badge
                                key={`offer-${offer.id || index}`}
                                title={offer.description}
                                Badgeclass="badge--green"
                            />;
                        }) : null}
                    </View>
                </View>


                {/* Main Content Section */}
                <View style={styles.mainContentSection}>
                    {/* Company/Plan Information (Left) */}
                    <View style={styles.companyInfoSection}>
                        <View style={styles.planLogo}>
                            <PlanLogoSection
                                imgSrc={providerLogo}
                                logoName={planName}
                            />
                            {integrationLable ? <View style={styles.integrationBadge}><Text style={styles.integrationText}>Integration</Text></View> : null}
                        </View>
                    </View>

                    <View style={styles.keyMetricsSection}>
                        {!(quote?.limits?.length < 3) ? null : <View style={styles.metricItem}>
                            <PlanInformation
                                planTitle="Claim Settlement Ratio"
                                planNumber={quote.planClaimSettlementRatio ? `${quote.planClaimSettlementRatio}%` : 'NA'}
                                classNameProp="align-left"
                                classNameProp2="truncate-unset"
                            />
                        </View>}
                        {quote?.limits?.length ? quote?.limits?.map((limit) => <View key={limit.name} style={styles.metricItem}>
                            <PlanInformation
                                planTitle={limit.name}
                                planNumber={limit.value}
                                USDValue={limit?.USDValue}
                                classNameProp="align-left"
                                classNameProp2="truncate-unset"
                            />
                        </View>) : null}
                    </View>
                </View>

                {isEnable?.SAVE_UPTO ?
                    <View style={styles.saveUptoMob}>
                        <SaveUpto labelTitleFor="save-up-to" />
                    </View> : null}

                {/* Plan Action Bar */}
                {/* <SelectionProvider quote={quote}>
                    <PlanActionBar quote={quote} />
                </SelectionProvider> */}

                <View style={styles.termCardMiddleSection}>
                   {/* {isEnable.STRATEGY ? <SelectionProvider quote={quote}>
                        <CurrentStrategy
                        title={YOUR_STRATEGY}
                        toolBoxIcon={Icons.IC_INFORMATION}
                        quote={quote}
                        />
                        </SelectionProvider> : null} */}
                    <View style={styles.termCardMiddleSectionLeft}>
                    <ComparePlan quote={quote} />
                    {isEnable.KEY_FEATURES ?
                        <SelectionProvider quote={quote}>
                        <PlanDetails features={features} quote={quote} />
                        </SelectionProvider>
                   : null}
                    </View>



                    <SelectionProvider quote={quote}>
                        <QuoteButton quote={quote} />
                    </SelectionProvider>
                </View>
                {(freeAddons?.length > 0
                    || optionalAddons?.length > 0
                    || quote?.insurerPartner?.length > 0)
                    ? <View style={styles.termCardBottomSection}>
                        <View style={styles.termCardBottomSectionWrapper}>
                            <View style={styles.termCardBottomLeft}>
                                <SelectionProvider quote={quote}>
                                    <TermInclusion
                                        freeAddons={freeAddons}
                                        optionalAddons={optionalAddons}
                                        addOns={quote?.addons?.filter(addon => addon?.is_available)}
                                        handleTermAddOns={handleTermAddOns}
                                        cardName="term--inclusion"
                                        cardButtonColorGreen="text--btn-green"
                                        cardButtonColorRed="text--btn-red"
                                    />
                                </SelectionProvider>
                            </View>
                            <View style={styles.termCardBottomRight}>
                                <TermPartnersInfo
                                    insurerPartner={quote?.insurerPartner}
                                    isIntegrated={!!quote?.selection.isIntegrated}
                                    handleToggleCertificate={handleToggleCertificate}
                                />
                            </View>
                        </View>
                        {showTermAddOns && <SelectionProvider quote={quote}>
                            <PlanAddons
                                freeAddons={freeAddons}
                                optionalAddons={optionalAddons}
                                addOns={quote?.addons?.filter(addon => addon?.is_available)}
                                handleTermAddOns={handleTermAddOns}
                                quote={quote}
                                submitAddOns={submitAddOns}
                                enquiries={enquiries}
                                enquiryId={enquiryId}
                                getQuotes={getQuotesData}
                                cardName="term--inclusion"
                                cardButtonColorGreen="text--btn-green"
                                cardButtonColorRed="text--btn-red"
                            />
                        </SelectionProvider>}
                        {toggleCertificate
                            && insurerPartner
                            && (
                                <TermPartnerCertificatePopup
                                    insurerPartner={insurerPartner}
                                    handleToggleCertificate={handleToggleCertificate}
                                    toggleCertificate={toggleCertificate}
                                />
                            )}
                    </View> : null}
            </View>
        </View>
    );
});

TermQuotesCard.displayName = 'TermQuotesCard';

export default TermQuotesCard;
