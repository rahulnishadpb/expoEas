import React from 'react';
import {View} from 'react-native';
import AccordionSection from './AccordionSection';
import RenderRow from './RenderRow';
import ActionButton from './ActionButton';
import Strings from '../../../../utilities/Strings';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import Icons from '../../../../utilities/IconsV2';

export const AccordionSections = ({
  policyDetailsData,
  expandedSections,
  toggleAccordionSection,
  getSignedUrlHandler,
  navigator,
  style,
  paymentItemStyle,
}) => {
  const memberDetailKeys = [
    'proposerDetails',
    ...(Object.keys(policyDetailsData || {}).includes('memberDetails')
      ? ['memberDetails']
      : []),
  ];

  const hasPolicyCopy =
    policyDetailsData?.policyCopy ||
    policyDetailsData?.policyDetails?.policyCopy ||
    policyDetailsData?.policyDetails?.documentUrl;

  return (
    <View style={style.accordionSections}>
      {/* Policy Details Section */}
      <AccordionSection
        title="Policy Details"
        isExpanded={expandedSections.policyDetails}
        onToggle={() => toggleAccordionSection('policyDetails')}
        style={style}>
        <View style={style.policyDetailsContent}>
          <View style={style.memberDetailsGrid}>
            {policyDetailsData.policyDetails?.items?.map((item, i) => (
              <View key={`${item.value}-${i}`} style={paymentItemStyle}>
                <RenderRow
                  name={item.label}
                  value={item.value}
                  from={true}
                  style={style}
                />
              </View>
            ))}
          </View>
        </View>
      </AccordionSection>

      {/* Member Details Section */}
      <AccordionSection
        title="Member Details"
        isExpanded={expandedSections.memberDetails}
        onToggle={() => toggleAccordionSection('memberDetails')}
        style={style}>
        <View style={style.memberDetailsContent}>
          {memberDetailKeys.map(key => {
            const value = policyDetailsData[key];
            if (!value) {
              return null;
            }

            return (
              <View key={key} style={style.memberDetailsGrid}>
                {value.items?.map((item, i) => (
                  <View key={`${item.value}-${i}`} style={paymentItemStyle}>
                    <RenderRow
                      name={item.label}
                      value={item.value}
                      from={true}
                      style={style}
                    />
                  </View>
                ))}
              </View>
            );
          })}
        </View>
      </AccordionSection>

      {/* Payment Summary Section */}
      {policyDetailsData.paymentSummary && (
        <AccordionSection
          title="Payment Summary"
          isExpanded={expandedSections.paymentSummary}
          onToggle={() => toggleAccordionSection('paymentSummary')}
          style={style}>
          <View style={style.paymentSummaryContent}>
            <View style={style.paymentDetailsGrid}>
              {policyDetailsData.paymentSummary.items?.map((item, i) => (
                <View key={`${item.value}-${i}`} style={paymentItemStyle}>
                  <RenderRow
                    name={item.label}
                    value={item.value}
                    from={true}
                    style={style}
                  />
                </View>
              ))}
            </View>
          </View>
        </AccordionSection>
      )}

      {/* Know Your Policy Section */}
      <AccordionSection
        title="Know Your Policy"
        isExpanded={expandedSections.knowYourPolicy}
        onToggle={() => toggleAccordionSection('knowYourPolicy')}
        style={style}>
        <View style={style.knowYourPolicyContent}>
          <View style={style.actionButtonsContainer}>
            <ActionButton
              icon={Icons.IC_RAISE_QUERY}
              text={Strings.RAISE_A_QUERY}
              onPress={() => navigator.navigate(RouteKeys.RAISE_QUERY)}
              style={style}
            />
            {hasPolicyCopy && (
              <ActionButton
                icon={Icons.IC_DOWNLOAD_POLICY}
                text={Strings.DOWNLOAD_POLICY}
                onPress={getSignedUrlHandler}
                style={style}
              />
            )}
          </View>
        </View>
      </AccordionSection>
    </View>
  );
};

