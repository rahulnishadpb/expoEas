import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import styles from './MemberAddOnStyle';
import { multipleUserAddons } from '../../../v2/quotesV2/api/quoteApiCall';

const MemberAddOn = ({ quote, getQuotes }) => {
    const { enquiries, enquiryId, countryProductId, refUrl } = useSelector((state) => state.quotesReducer);
    const enquiry = enquiries?.[0] || {};

    // Get payTerm from enquiry filters
    const payTerm = enquiry?.filters?.find(filter => filter?.filterSortMasterId === 25)?.values?.[0];
    const [showPopup, setShowPopup] = useState(false);
    const [showSelectedList, setShowSelectedList] = useState([]);
    const [addonsMap, setAddonsMap] = useState(new Map());
    const [membersData, setMembersData] = useState([]);
    const [labelText, setLabelText] = useState('Select Add-Ons');
    let updatedAddonsMap = new Map();
    const ADNIC = 70;

    const handlePopup = (status) => {
        setShowPopup(status);
    };

    useEffect(() => {
        let newAddonsMap = new Map();
        quote.membersBreakup?.forEach((item) => {
            item?.addons?.forEach((addon) => {
                const existingAddon = newAddonsMap.get(addon.id);
                // Retrieve the existing addon from the Map
                if (!existingAddon && addon?.is_available) {
                    newAddonsMap.set(addon.id, {
                        ...addon,
                        memberIds: [
                            {
                                id: item.memberId,
                                is_available: addon.is_available,
                                is_included: addon.is_included,
                                is_selected: addon.is_selected,
                                enquiryId: item.enquiryId,
                                cover: addon.cover,
                                premium: addon.premium,
                            },
                        ],
                    });
                } else {  // Add a new key-value pair to the Map
                    const existingMember = existingAddon?.memberIds.find(
                        (member) => member.id === item.memberId
                    );
                    if (!existingMember) {
                        existingAddon?.memberIds.push({
                            id: item.memberId,
                            is_available: addon.is_available,
                            is_included: addon.is_included,
                            is_selected: addon.is_selected,
                            enquiryId: item.enquiryId,
                            cover: addon.cover,
                            premium: addon.premium,
                        });
                    } else {
                        existingMember.is_available = addon.is_available;
                        existingMember.is_included = addon.is_included;
                        existingMember.is_selected = addon.is_selected;
                        existingMember.enquiryId = item.enquiryId;
                        existingMember.cover = addon.cover;
                        existingAddon.premium = addon.premium;
                    }
                }
            });
        });
        setAddonsMap(newAddonsMap);
        updateLabelText(newAddonsMap);
    }, [quote]);

    useEffect(() => {
        const memberRelationShip = enquiries?.map((item) => {
            const member = quote?.membersBreakup?.find(member => member?.enquiryId === item?.enquiryId);
            return member ? { id: member?.memberId, relationshipName: item?.relationship?.displayName } : null;
        })?.filter(member => member !== null);
        setMembersData(memberRelationShip);
    }, []);

    const handleList = (id) => {
        if (showSelectedList.includes(id)) {
            setShowSelectedList([]);
        } else {
            setShowSelectedList([id]);
        }
    };

    const handleParentCheckbox = (addon_id) => {
        updatedAddonsMap = new Map(addonsMap);
        const addon = updatedAddonsMap.get(addon_id);

        if (!addon) {return;}

        // Check if any of the child checkboxes is selected
        const isAnyChildSelected = addon.memberIds.some((member) => member.is_selected);

        setShowSelectedList([addon_id]);
        // Toggle the isSelected property for each member
        const updatedMemberIds = addon.memberIds.map((member) => ({
            ...member,
            is_selected: !isAnyChildSelected,
        }));

        const updatedAddon = {
            ...addon,
            memberIds: updatedMemberIds,
        };

        updatedAddonsMap.set(addon_id, updatedAddon);
        setAddonsMap(updatedAddonsMap);
    };

    const handleSelectedAddons = (addon_id, member_id) => {
        const IS_ADNIC = quote?.providerId === ADNIC;
        updatedAddonsMap = new Map(addonsMap);
        const addon = updatedAddonsMap.get(addon_id);
        if (!addon) {return;}

        const memberIndex = addon.memberIds.findIndex((member) => member.id === member_id);
        if (memberIndex === -1) {return;}

        const isAlreadySelected = addon.memberIds[memberIndex].is_selected;
        let updatedMemberIds = [
            ...addon.memberIds.slice(0, memberIndex),
            {
                ...addon.memberIds[memberIndex],
                is_selected: !isAlreadySelected,
            },
            ...addon.memberIds.slice(memberIndex + 1),
        ];

        if (IS_ADNIC) {
            updatedMemberIds = updatedMemberIds.map(member => ({
                ...member,
                is_selected: !isAlreadySelected,
            }));
        }

        const updatedAddon = {
            ...addon,
            memberIds: updatedMemberIds,
            is_selected: updatedMemberIds.some((member) => member.is_selected),
        };

        updatedAddonsMap.set(addon_id, updatedAddon);
        setAddonsMap(updatedAddonsMap);
    };

    const submitAddons = () => {
        let reqData = {
            enquiryId: enquiryId,
            usersAddonsData: [],
            planVariantId: quote?.copaymentGroupId,
        };
        let usersAddonsData = [];

        Array.from(addonsMap.values()).forEach((addon) => {
            addon.memberIds.forEach((member) => {
                if (member.is_selected && !member.is_included) {
                    const existingUserData = usersAddonsData.find((data) => data.enquiryId === member.enquiryId);
                    if (existingUserData) {
                        existingUserData.addOns.push({
                            addOnId: addon.id,
                            cover: member.cover,
                            term: null,
                        });
                    } else {
                        const data = {
                            enquiryId: member.enquiryId,
                            addOns: [
                                {
                                    addOnId: addon.id,
                                    cover: member.cover,
                                    term: null,
                                },
                            ],
                        };
                        usersAddonsData.push(data);
                    }
                }
            });
        });

        // Add empty addOns for enquiries with no selected addons
        Array.from(addonsMap.values()).forEach((addon) => {
            addon.memberIds.forEach((member) => {
                if (!member.is_selected) {
                    const existingUserData = usersAddonsData.find((data) => data.enquiryId === member.enquiryId);
                    if (!existingUserData) {
                        const data = {
                            enquiryId: member.enquiryId,
                            addOns: [],
                        };
                        usersAddonsData.push(data);
                    }
                }
            });
        });

        reqData.usersAddonsData = usersAddonsData;
        multipleUserAddons(reqData, refUrl).then((res) => {
            if (res.status === 200) {
                getQuotes(enquiries, enquiryId, countryProductId, '', payTerm);
                setShowPopup(false);
                updateLabelText(addonsMap);
            }
        });
    };

    const updateLabelText = (addonsMap) => {
        const allUnselected = Array.from(addonsMap.values()).every((addon) =>
            addon.memberIds.every((member) => !member.is_selected)
        );
        setLabelText(allUnselected ? 'Select Add-Ons' : 'Selected Add-Ons');
    };

    const getMemberStatus = (addon, memberId) => {
        const member = addon.memberIds.find((m) => m.id === memberId);
        const isSelected = member?.is_selected;
        const isAvailable = member?.is_available;
        const isIncluded = member?.is_included;
        const memberPremium = member?.premium;
        return { isSelected, isAvailable, isIncluded, memberPremium };
    };

    const renderCheckbox = useCallback((isChecked, isDisabled = false) => {
        return (
            <View style={[
                styles.checkboxContainer,
                isChecked && styles.checkboxContainerChecked,
                isDisabled && styles.checkboxDisabled,
            ]}>
                {isChecked && <Icon name="check" size={12} color="#fff" />}
            </View>
        );
    }, []);

    const renderMemberItem = useCallback(({ item: member, addon }) => {
        if (!addon.memberIds.some((m) => m.id === member.id)) {
            return null;
        }

        const { isSelected, isAvailable, isIncluded, memberPremium } = getMemberStatus(addon, member.id);

        if (!isAvailable) {return null;}

        const isDisabled = isIncluded && isSelected && isAvailable;

        return (
            <View style={styles.innerListItem}>
                <TouchableOpacity
                    style={styles.innerTypeCoverageField}
                    onPress={() => {
                        if (isAvailable && !isIncluded) {
                            handleSelectedAddons(addon.id, member.id);
                        }
                    }}
                    disabled={isDisabled}
                >
                    {renderCheckbox(isSelected, isDisabled)}
                    <View style={styles.innerTypeOfText}>
                        <Text style={styles.memberName}>{member.relationshipName}</Text>
                        <Text style={styles.memberPremium}>AED {memberPremium}</Text>
                    </View>
                </TouchableOpacity>
            </View>
        );
    }, [getMemberStatus, handleSelectedAddons, renderCheckbox]);

    const renderAddonItem = useCallback(({ item: addon }) => {
        const addonnn = addonsMap.get(addon.id);
        const isChecked = addonnn.memberIds.filter((m) => m.is_selected).length > 0;
        const isAvailable = addonnn.memberIds.filter((m) => m.is_available).length > 0;

        if (!isAvailable) {return null;}

        const isActive = isChecked && showSelectedList.includes(addon.id);

        return (
            <View style={[styles.addonItem, isActive && styles.addonItemActive]}>
                <TouchableOpacity
                    style={[styles.typeCoverageField, isChecked && styles.typeCoverageFieldActive]}
                    onPress={() => {
                        if (membersData.length === 1) {
                            handleSelectedAddons(addon.id, membersData[0].id);
                        } else {
                            handleParentCheckbox(addon.id);
                        }
                    }}
                >
                    {renderCheckbox(isChecked)}
                    <TouchableOpacity
                        style={styles.typeOfText}
                        onPress={() => handleList(addon.id)}
                    >
                        <Text style={styles.addonName}>{addon.name}</Text>
                        {enquiries?.length === 1 && (
                            <Text style={styles.premiumText}>AED {addon.premium}</Text>
                        )}
                    </TouchableOpacity>
                </TouchableOpacity>

                {showSelectedList.includes(addon.id) && membersData.length > 1 && (
                    <View style={styles.innerList}>
                        <FlatList
                            data={membersData}
                            renderItem={({ item }) => renderMemberItem({ item, addon })}
                            keyExtractor={(member) => `${addon.id}_${member.id}`}
                            scrollEnabled={false}
                        />
                    </View>
                )}
            </View>
        );
    }, [addonsMap, showSelectedList, membersData, enquiries, handleSelectedAddons, handleParentCheckbox, handleList, renderCheckbox, renderMemberItem]);

    const addonsList = Array.from(addonsMap.values());

    return (
        <View style={styles.cvrgTypCont}>
            <TouchableOpacity
                onPress={() => handlePopup(!showPopup)}
                activeOpacity={0.7}
            >
                <LinearGradient
                    colors={['#d1fbfd', '#eaf8f8', '#f1f7f7', '#d2fbfd']}
                    locations={[0, 0.32, 0.67, 1]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.cvrgHead}
                >
                    <Text style={styles.cvrgHeadText}>{labelText}</Text>
                    <Icon name={showPopup ? 'chevron-down' : 'chevron-up'} size={16} color="#177879" />
                </LinearGradient>
            </TouchableOpacity>

            <Modal
                visible={showPopup}
                transparent={true}
                animationType="slide"
                onRequestClose={() => handlePopup(false)}
            >
                <View style={styles.modalContainer}>
                    <TouchableOpacity
                        style={{ flex: 1 }}
                        activeOpacity={1}
                        onPress={() => handlePopup(false)}
                    />
                    <View style={styles.cvrgListCont}>
                        <View style={styles.cvrgListHeader}>
                            <Text style={styles.cvrgListHeaderText}>Select Add-Ons</Text>
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={() => handlePopup(false)}
                            >
                                <Icon name="x" size={16} color="#666" />
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={addonsList}
                            renderItem={renderAddonItem}
                            keyExtractor={(addon) => addon.id.toString()}
                            contentContainerStyle={styles.addonListContainer}
                        />

                        {/* {enquiries?.length > 1 && (
                            <Text style={styles.cvrgInfo}>
                                *Premium shown is for one person.
                            </Text>
                        )} */}

                        <TouchableOpacity
                            style={styles.sbmtCvrgBtn}
                            onPress={submitAddons}
                        >
                            <Text style={styles.sbmtCvrgBtnText}>Submit Now</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default React.memo(MemberAddOn);
