import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import NetworkDetails from './NetworkDetails';
import GarageDetails from './GarageDetails';
import Options from './Options';
import { getAddonTextForDetail } from '../../../../utilities/QuoteUtils';
import { styles } from './TabContentStyles';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants';

const TAB_ID = {
	POLICY_DETAILS: 1,
	CO_PAYMENT: -2,
};

const CO_PAYMENT_CONTENT_ID = {
	LABORATORY_TESTS: 6,
	OP_CONSULTATIONS: 2,
	PHARMACY: 3,
	PHYSIOTHERAPY: 8,
	DEDUCTIBLE: 22,
	CO_INSURANCE: 23,
};
const TabContent = ({ tabData, planId, isMobile, enquiry, networkHospitalUrl, garageListUrl, countryProductId, providerId, subTpaId, addons, showPriceOnRequest }) => {
	const [showContent, setShowContent] = useState({});
	const flatListRef = useRef(null);

	useEffect(
		() => {
			const contentList = {};
			tabData.content?.map(content => contentList[content.name] = true);
			setShowContent(contentList);

			return () => setShowContent({});
		},
		[tabData]
	);

	const handleOptionSelect = useCallback((index) => {
		if (flatListRef.current) {
			flatListRef.current.scrollToIndex({
				index,
				animated: true,
				viewPosition: 0,
			});
		}
	}, []);

	const isPolicyDetailsTab = tabData.id === TAB_ID.POLICY_DETAILS;

	const isNetworkListTab = tabData.name === 'Network List';

	const isGarageListTab = tabData.name === 'Garage List';

	const isCoPaymentTab = tabData.id === TAB_ID.CO_PAYMENT;

	function handleContentDropdown( name ) {
		return () => {
			setShowContent(
				{
					...showContent,
					[name]: !showContent[name],
				}
			);
		};
	}

	const WhatYouShouldKnow = ({ id }) => {
		return (
			<View>
				<Text style={styles.coPayHeading}>What you should know</Text>
				{
					id === CO_PAYMENT_CONTENT_ID.LABORATORY_TESTS &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
							Any medical test is considered a diagnosis, for example a blood test, an X-ray or even an MRI scan. Based on the plan you purchase, you will pay a percentage of the same bill.
						</Text>
					</View>
				}
				{
					id === CO_PAYMENT_CONTENT_ID.OP_CONSULTATIONS &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
							This is the percentage of the bill you will pay to the facility for meeting the doctor.
						</Text>
					</View>
				}
				{
					id === CO_PAYMENT_CONTENT_ID.PHARMACY &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
							Based on the plan you purchase, you will have to pay a percentage of the medication bill prescribed by the doctor.
						</Text>
					</View>
				}
				{
					id === CO_PAYMENT_CONTENT_ID.PHYSIOTHERAPY &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
							In case of an injury where you require physiotherapy, you will pay a percentage of the same bill.
						</Text>
					</View>
				}
				{
					id === CO_PAYMENT_CONTENT_ID.DEDUCTIBLE &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
						The initial amount of money an insured individual must pay out of pocket for covered medical expenses before the insurance plan starts covering costs.
						</Text>
					</View>
				}
				{
					id === CO_PAYMENT_CONTENT_ID.CO_INSURANCE &&
					<View style={styles.tabParagraph}>
						<Text style={styles.coPayText}>
						The percentage of costs shared between you and your insurance company after you've met your deductible.
						</Text>
					</View>
				}
			</View>
		);
	};

	let contents = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_2 ? Array.isArray(tabData?.content) &&
		tabData?.content?.map((content, index) => {
			let subGroupData = content?.subGroups;
			subGroupData = content?.subGroups?.filter((subgroup) => {
				if (subgroup?.features?.[0]?.value == 'Not Covered' || subgroup?.features?.[0]?.value == '' || !subgroup?.features?.[0]?.value) {
					return false;
				}
				return true;
			});
			if (subGroupData?.length == 0) {
				return null;
			}

			return {
				...content,
				subGroups: subGroupData,
			};
		}).filter(value => value != null) : tabData?.content;

	const renderContentItem = ({ item, index }) => {
		let subGroupData = item?.subGroups;
		if (!item || subGroupData?.length == 0) {
			return null;
		}
		return (
			<View style={styles.tabsBodyItems}>
				<View style={styles.containerDetails}>
				<TouchableOpacity
					style={styles.tabTitleWrap}
					onPress={handleContentDropdown(item.name)}
					activeOpacity={0.7}
				>
					{!!item.logoUrl && (
						<View style={styles.logoSection}>
							<Image
								source={{ uri: item.logoUrl }}
								style={styles.logo}
								resizeMode="contain"
							/>
						</View>
					)}
					<Text style={[styles.tabTitles, item.logoUrl && styles.tabTitlesWithLogo]}>{item.name}</Text>
					<View style={styles.arrowDownBtn}>
						<Icon
							name={showContent[item.name] ? 'chevron-up' : 'chevron-down'}
							size={16}
							color="#666"
						/>
					</View>
				</TouchableOpacity>
					<View style={styles.tabsInformation}>
						{showContent[item.name] ? (
							<View>
								{
								subGroupData?.length ?
								subGroupData?.map((subgroup, subgroupIndex) => {
									return (
									<View key={subgroupIndex}>
										{!!subgroup.name && (
											<Text style={styles.tabSubTitles}>
												{subgroup.name}
											</Text>
										)}
											<View style={styles.tabParagraph}>
												{
													subgroup.features?.map((feature, featureIndex) => {
														let addonItemText = '';
														if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && subgroup.addonId && addons?.length && feature?.value?.includes('AED')) {
															let addon = addons.find(addon => addon.id == subgroup.addonId);
															addonItemText = getAddonTextForDetail(addon, {
																planId: planId,
																showPriceOnRequest: showPriceOnRequest,
															});
														}
														let text = feature?.key && tabData.name !== 'Co-Payments' ? feature?.key : '';

														if (feature?.key && feature?.value && tabData.name !== 'Co-Payments')
															{text += ' : ';}
														if (addonItemText) {
															text += addonItemText;
														} else if (feature?.value)
															{text += feature?.value;}

														return (
															<Text key={featureIndex} style={styles.pInfo}>
																{text}
															</Text>
														);
													})
												}
											</View>
										</View>
									);
								}) : (
									<Text style={styles.notCoveredText}>Not Covered</Text>
								)
							}
							{
								isCoPaymentTab &&
								Object.values(CO_PAYMENT_CONTENT_ID).some(_id => _id === item.id) &&
								<WhatYouShouldKnow id={item.id}/>
							}
							</View>
						) : null}
					</View>
				</View>
			</View>
		);
	};

	const renderListFooter = () => {
		return (
			<View>
				{
					isNetworkListTab &&
					<NetworkDetails
						planId={planId}
						isMobile={isMobile}
						enquiry={enquiry}
						networkHospitalUrl={networkHospitalUrl}
						providerId={providerId}
						subTpaId={subTpaId}
					/>
				}
				{
					isGarageListTab &&
					<GarageDetails
						planId={planId}
						isMobile={isMobile}
						enquiry={enquiry}
						garageListUrl={garageListUrl}
						providerId={providerId}
					/>
				}
			</View>
		);
	};

	const onScrollToIndexFailed = useCallback((info) => {
		const wait = new Promise(resolve => setTimeout(resolve, 500));
		wait.then(() => {
			if (flatListRef.current) {
				flatListRef.current.scrollToIndex({
					index: info.index,
					animated: true,
					viewPosition: 0,
				});
			}
		});
	}, []);

	return (
		<View style={{ flex: 1 }}>
			{isPolicyDetailsTab &&
				<Options
					content={contents}
					countryProductId={countryProductId}
					enquiryId={enquiry?.enquiryId}
					onOptionSelect={handleOptionSelect}
				/>
			}
			<FlatList
				ref={flatListRef}
				data={Array.isArray(contents) ? contents : []}
				renderItem={renderContentItem}
				keyExtractor={(item, index) => index.toString()}
				ListFooterComponent={renderListFooter}
				style={[
					styles.tabsBody,
					countryProductId == 1 && styles.leftRightPadding,
					isPolicyDetailsTab && styles.policyDetailsSection,
				]}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 20 }}
				onScrollToIndexFailed={onScrollToIndexFailed}
			/>
		</View>
	);
};

export default TabContent;
