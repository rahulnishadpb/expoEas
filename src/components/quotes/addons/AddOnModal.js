import React, { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { View, Text, TouchableOpacity, Modal, ScrollView, Image } from 'react-native';
import MultiAddon from './MultiAddon';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import styles from './PlanAddonsStyle';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import Icons from '../../../utilities/IconsV2';
import { submitAddOnsAPI } from '../actions/filterPopupActions';
import { setEnquiries } from '../actions/QuoteActions';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';

/**
 * Component for showing addons on m-web.
 *
 * @component
 * @addonItem
 * return (
 *   multselect checkbox depend upon condition
 * )
 */
const AddOnModal = (props) => {
	const [addons, setAddons] = useState([]);
	const [showCoverTerm, setShowCoverTerm] = useState(false);
	const {
		countryProductId,
	} = useSelector(state => state.quotesReducer);
	const dispatch = useDispatch();
	const wrapperRef = useRef(null);

	const ADDONS_TITLE = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? 'Available Addons' : 'Available Rider(s)';

	const initAddons = () => {
		const { enquiryAddOns = [], addons = [] } = props;
		setAddons(
			addons.map(addon => {
				const isSelected = enquiryAddOns.some(selectedAddon => selectedAddon.addOnId === addon.id);
				return { ...addon, isSelected };
			})
		);
	};

	useEffect(() => {
		props.addons && initAddons();
		return () => addons.length && setAddons([]);
	}, []);

	/**
	 * handleChange function  maps over the array and  change in is_Selected property.
	 * @param   {number} selectedAddonId id.
	 * @param   {number} actualAddonId id.
	 */
	function handleChange(selectedAddonId, actualAddonId) {
		if (selectedAddonId == actualAddonId) {
			//not a multi addon case
			setAddons(
				addons.map(addon => {
					return addon.id === selectedAddonId
						? { ...addon, isSelected: !addon.isSelected }
						: addon;
				})
			);
		} else {
			//a multi addon case
			//remove actualAddonId from root addons
			//add selectedAddonId addon to root addons

			//remove selectedAddonId addon from covers
			//add actualAddonId in covers

			//add covers in selectedAddonId
			if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5) {

				let covers = [];

				let rootAdons = addons.filter(addon => addon.id != actualAddonId); //remove actualAddonId from root addons
				let rootAdonsToBeAddedInCoversIndex = addons.findIndex(addon => addon.id == actualAddonId);
				if (rootAdonsToBeAddedInCoversIndex != -1 && addons[rootAdonsToBeAddedInCoversIndex] && addons[rootAdonsToBeAddedInCoversIndex]?.covers && addons[rootAdonsToBeAddedInCoversIndex]?.covers.length) {
					let rootAdonsToBeAddedInCovers = addons.find(addon => addon.id == actualAddonId);
					covers = addons[rootAdonsToBeAddedInCoversIndex]?.covers;
					let selectedCoverAddon = addons[rootAdonsToBeAddedInCoversIndex]?.covers?.find(addonCover => addonCover.cover == selectedAddonId);

					if (selectedCoverAddon && rootAdons && rootAdons.length && rootAdonsToBeAddedInCovers) {
						if (covers?.length) {
							rootAdonsToBeAddedInCovers.covers = covers;
						}
						if (!rootAdonsToBeAddedInCovers.isSelected) {
							rootAdonsToBeAddedInCovers.isSelected = !rootAdonsToBeAddedInCovers.isSelected;
						}
						rootAdonsToBeAddedInCovers.cover = selectedCoverAddon?.cover || rootAdonsToBeAddedInCovers.cover;
						rootAdonsToBeAddedInCovers.coverText = selectedCoverAddon?.name || rootAdonsToBeAddedInCovers.coverText;
						rootAdonsToBeAddedInCovers.term = selectedCoverAddon?.term || rootAdonsToBeAddedInCovers.term;
						rootAdons.splice(rootAdonsToBeAddedInCoversIndex, 0, rootAdonsToBeAddedInCovers);
					}
				}
				setAddons(rootAdons);
			} else {
				let covers = [];

				let rootAdons = addons.filter(addon => addon.id != actualAddonId); //remove actualAddonId from root addons
				let rootAdonsToBeAddedInCoversIndex = addons.findIndex(addon => addon.id == actualAddonId);
				if (rootAdonsToBeAddedInCoversIndex != -1 && addons[rootAdonsToBeAddedInCoversIndex] && addons[rootAdonsToBeAddedInCoversIndex]?.covers && addons[rootAdonsToBeAddedInCoversIndex]?.covers.length) {
					//remove selectedAddonId addon from covers
					covers = addons[rootAdonsToBeAddedInCoversIndex]?.covers?.filter(addonCover => addonCover.id != selectedAddonId);
					let rootAdonsToBeAddedInCovers = addons.find(addon => addon.id == actualAddonId);
					//add actualAddonId in covers
					covers.push(rootAdonsToBeAddedInCovers);

					let selectedCoverAddon = addons[rootAdonsToBeAddedInCoversIndex]?.covers?.find(addonCover => addonCover.id == selectedAddonId);
					if (selectedCoverAddon && rootAdons && rootAdons.length) {
						//add covers in selectedAddonId
						if (covers?.length) {
							selectedCoverAddon.covers = covers;
						}
						selectedCoverAddon.isSelected = !selectedCoverAddon.isSelected;
						//add selectedAddonId to root addons
						rootAdons.splice(rootAdonsToBeAddedInCoversIndex, 0, selectedCoverAddon);
					}
				}
				setAddons(rootAdons);
			}
		}
	}

	function getOtherAddons() {
		const otherAddons = [];
		props.enquiryAddOns.forEach(addon => {
			const isNotInThisPlanAddon = !props.addons.some(planAddon => planAddon.id === addon.addOnId);
			if (isNotInThisPlanAddon) {
				otherAddons.push(
					{
						addOnId: addon.addOnId,
						cover: null,
						term: null,
					}
				);
			}
		});
		return otherAddons;
	}

	/**
	 * handleSubmit function calls an API to submit selected Addons
	 * @param   {array} selectedAddon array of addons.
	 * @param {getQuotes} API  getQuotes API get called everytime the submit addons is submitted and retry which is coming in response headers is true.
	 * @param {props.setTimer} - is used to setTimer back to 0, and v2 APi get called until timer is 15. handled in componentDidUpdate()- HealthQuotePage.
	 */
	function handleSubmit() {
		const _selectedAddons = addons
			.filter(addon => addon.isSelected)
			.map(addon => {
				return {
					addOnId: addon.id,
					cover: addon.cover || null,
					term: addon.term || null,
				};
			})
			.concat(getOtherAddons());
		const { enquiryId, enquiries, getQuotes } = props;

		StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
        StorageUtils.removeDataFromStorage(StorageKeys.RETRY);
		//abort all v2 calls first
		if (props.abortV2Calls) {
			props.abortV2Calls();
		}
		submitAddOnsAPI(props.enquiryId, { addOns: _selectedAddons })
			.then(() => {
				const updated = enquiries?.map((enquiry) => {
					return enquiry.enquiryId === enquiryId
						? { ...enquiry, addOns: _selectedAddons }
						: enquiry;
				});
				if (updated) {
					dispatch(setEnquiries(updated));
				}
				props.setAddOns(_selectedAddons);
				if (getQuotes) {


					if (props.startTimer) {
						props.startTimer();
					}

					getQuotes(enquiries, enquiryId, countryProductId);

					// closes the modal once submitted button is clicked
					props.addonTooltipClicked();
				}
			})
			.catch((error) => {
				console.log('error in submitAddOnsAPI', error);
			});
	}

	return (
		<Modal
			visible={props.toggleAddons}
			transparent={true}
			animationType="slide"
			onRequestClose={props.addonTooltipClicked}
		>
			<View style={styles.modalOverlay}>
				<TouchableOpacity
					style={styles.modalBackdrop}
					onPress={props.addonTooltipClicked}
					activeOpacity={1}
				/>
				<View style={styles.modalBody}>
					<View style={styles.modalHeader}>
						<Text style={styles.modalTitle}>{ADDONS_TITLE}</Text>
						<TouchableOpacity
							style={styles.addonClose}
							onPress={props.addonTooltipClicked}
							activeOpacity={0.7}
						>
							<Text style={styles.addonCloseText}>×</Text>
						</TouchableOpacity>
					</View>
					<ScrollView style={styles.addonContainer} showsVerticalScrollIndicator={false}>
						<View style={styles.addonUl}>
							{addons?.map((addon, index) => {
								return addon.is_available ? (
									<AddonItem
										{...props}
										key={index}
										index={index}
										item={addon}
										handleChange={handleChange}
									/>
								) : null;
							})}
						</View>
					</ScrollView>
					<View style={styles.addonFooter}>
						<TouchableOpacity
							style={styles.btnAddonSubmit}
							onPress={handleSubmit}
							activeOpacity={0.8}
						>
							<Text style={styles.btnAddonSubmitText}>Submit</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
	);
};
export default AddOnModal;


const AddonItem = (props) => {
	const [selectedAddon, setSelectedAddon] = useState(props.item);
	const [showCoverTerm, setShowCoverTerm] = useState(false);
	const {
		countryProductId,
	} = useSelector(state => state.quotesReducer);
	const wrapperRef = useRef(null);

	const handleDropdownChange = (item) => {
		const multiAddons = {
			cover: item.cover || null,
			term: item.term || null,
		};
		setSelectedAddon(item);
		toggleShowCoverTerm();
		props.handleChange(item.id, props.item?.id);
	};

	const handleClickOutside = (event) => {
		if (showCoverTerm && wrapperRef.current && !wrapperRef.current.contains(event.target)) {
			toggleShowCoverTerm();
		}
	};

	const toggleShowCoverTerm = () => {
		setShowCoverTerm(!showCoverTerm);
	};

	const renderAddonItem = (item, index) => {
		let isIncluded = item?.is_included;
		let addonItemText = '';
		if (item?.premium > 0 && !isIncluded) {
			if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && item?.showPriceOnRequest) {
				addonItemText = 'On Request';
			} else {
				addonItemText = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && props?.quote?.showPriceOnRequest ? 'On Request' : `Đ${item.premium}`;
			}
		} else if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && !isIncluded && props?.quote?.planId == '1641') {
			if (item.is_selected) {
				addonItemText = 'Included';
			} else {
				addonItemText = 'On Request';
			}
		} else if (isIncluded) {
			isIncluded = true;
			addonItemText = 'Included';
		} else if (item?.premium == 0 && countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && item?.showPriceOnRequest) {
			addonItemText = 'On Request';
		}

		const isChecked = isIncluded || item.isSelected;

		return (
			<View key={item.id} style={styles.addonListItem}>
				<TouchableOpacity
					style={styles.addonRow}
					onPress={() => {
						if (!isIncluded) {
							props.handleChange(item.id, item.id);
						}
					}}
					activeOpacity={isIncluded ? 1 : 0.7}
				>
					<View style={[
						styles.checkbox,
						isChecked ? styles.checkboxChecked : styles.checkboxUnchecked,
					]}>
						{isChecked && <Text style={styles.checkmark}>✓</Text>}
					</View>
					<View style={styles.addonInfo}>
						<View style={styles.addonTextRow}>
							<Text style={styles.addonName} numberOfLines={1}>
								{item.name}{item?.coverText ? `: ${item.coverText}` : ''}
							</Text>
							{!!item?.tool_tip && (
								<CustomTooltip text={item.tool_tip}>
									<Image
										style={styles.infoIcon}
										resizeMode="contain"
										source={Icons.IC_INFORMATION}
									/>
								</CustomTooltip>
							)}
							{item?.covers && item?.covers.length ? (
								<View style={styles.addonsDropdownMain} ref={wrapperRef}>
									<TouchableOpacity
										style={styles.addonDropdownwb}
										onPress={() => {
											toggleShowCoverTerm();
										}}
										activeOpacity={0.7}
									>
										<View style={styles.sqrArrow}>
											<View style={styles.sqrArrowIcons} />
										</View>
									</TouchableOpacity>
									<MultiAddon
										showCoverTerm={showCoverTerm}
										index={index}
										addon={item}
										multiAddon={selectedAddon}
										onDropdownChange={handleDropdownChange}
										title={countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? item.displayName : 'Cover'}
									/>
								</View>
							) : null}
						</View>
					</View>
					<Text style={styles.addonPrice}>
						{addonItemText}
					</Text>
				</TouchableOpacity>
			</View>
		);
	};

	const { item, index } = props;
	return (
		<View style={styles.addonItemContainer}>
			{renderAddonItem(item, index)}
		</View>
	);
};
