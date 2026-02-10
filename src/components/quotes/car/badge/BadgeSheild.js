import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Linking, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { nriFeatures, nonNriFeatures, careFeature, carFeatures } from './advantageData';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants';
import { styles } from './BadgeSheildStyle';
import HtmlOrTextRenderer from '../../htmlText/HtmlOrTextRenderer';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2.js';

function BadgeSheild({ quote }) {
    const { countryProductId } = useSelector(state => state.quotesReducer);
    const [showModal, setShowModal] = useState(false);
    const [expanded, setExpanded] = useState({});
    const { providerId, planId } = quote || {};

    const isNri = () => {
        return (providerId === 94 || (providerId === 4 && [2230, 2231, 2232, 2233, 2234, 2235].includes(planId)) || (
            providerId === 64 && [2373, 2374, 2375, 2376, 2377, 2378].includes(planId)
        ));
    };

    const isEcarePlan = [1756, 1757].includes(planId);

    const isIndian = isNri();

    const isTPLCard = quote?.repairTypeId === 4;

    const featureList = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? (isTPLCard ? carFeatures?.slice(0,4) : carFeatures) : isEcarePlan ? careFeature : (isIndian ? nriFeatures : nonNriFeatures);

    if (Object.keys(expanded).length === 0 && featureList?.length) {
        const initialExpandedState = featureList.reduce((acc, _, index) => {
            acc[index] = true; // Open all items by default
            return acc;
        }, {});
        setExpanded(initialExpandedState);
    }

    const toggleAccordion = (index) => {
        setExpanded((prevExpanded) => ({
            ...prevExpanded,
            [index]: !prevExpanded[index],
        }));
    };

    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const handleLinkPress = async (url) => {
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                await Linking.openURL(url);
            }
        } catch (error) {
            console.error('Error opening link:', error);
        }
    };

    const renderDetail = (detail, index) => {
        if (detail.includes('https://')) {
            const parts = detail.split('https://');
            const textPart = parts[0];
            const linkPart = parts[1];
            const url = `https://${linkPart}`;

            return (
                <View key={index} style={styles.detailItem}>
                    <HtmlOrTextRenderer content={textPart} textStyle={styles.detailText} />
                    <TouchableOpacity onPress={() => handleLinkPress(url)}>
                        <Text style={styles.linkText}>{linkPart}</Text>
                    </TouchableOpacity>
                </View>
            );
        }

        return (
            <View key={index} style={styles.detailItem}>
                <HtmlOrTextRenderer content={detail} textStyle={styles.detailText} />
            </View>
        );
    };

    return (
        <View>
            <TouchableOpacity
                style={styles.protactBadge}
                onPress={openModal}
                activeOpacity={0.7}
            >
                <View style={styles.bdgIcon}>
                    <Image
                        source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/pb-advantage-icon.png' }}
                        style={styles.diamondIcon}
                        resizeMode="contain"
                    />
                </View>
                <Text style={styles.protactBText}>PB Advantage</Text>
                <Image
                    source={{ uri: Icons.IC_RIGHT_CHEVRON }}
                    style={styles.arrowIcon}
                    resizeMode="contain"
                />
            </TouchableOpacity>

            <Modal
                visible={showModal}
                transparent={true}
                animationType="slide"
                onRequestClose={closeModal}
            >
                <View style={styles.modalOverlay}>
                    <TouchableOpacity
                        style={styles.modalBackdrop}
                        activeOpacity={1}
                        onPress={closeModal}
                    />
                    <View style={styles.modalMain}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalHeaderText}>
                                Exclusive Feature with Distinctive Benefits
                            </Text>
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={closeModal}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.closeButtonText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            style={styles.modalBody}
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={styles.modalUl}>
                                {featureList?.map((feature, index) => (
                                    <View key={index} style={styles.modalLi}>
                                        <View style={styles.logoBox}>
                                         <CustomImage style={styles.featureImage} source={feature.imgSrc} />
                                        </View>
                                        <View style={styles.leftContent}>
                                            <TouchableOpacity
                                                style={styles.titleContainer}
                                                onPress={() => toggleAccordion(index)}
                                                activeOpacity={0.7}
                                            >
                                                <Text style={styles.mdTitle}>{feature.title}</Text>
                                                <View style={[
                                                    styles.collapseButton,
                                                    expanded[index] && styles.collapseButtonExpanded,
                                                ]}>
                                                    <View style={styles.dropdownArrow} />
                                                </View>
                                            </TouchableOpacity>

                                            {expanded[index] && (
                                                <View style={styles.itemsCollapse}>
                                                    {feature.description?.length > 0 && (
                                                        <View style={styles.descriptionContainer}>
                                                            {feature.description.map((desc, i) => (
                                                                <View key={i} style={styles.descriptionItem}>
                                                                    <HtmlOrTextRenderer
                                                                        content={desc}
                                                                        textStyle={styles.mdDescription}
                                                                    />
                                                                </View>
                                                            ))}
                                                        </View>
                                                    )}

                                                    {feature.details?.length > 0 && (
                                                        <View style={styles.mdDetails}>
                                                            {feature.details.map((detail, i) => renderDetail(detail, i))}
                                                        </View>
                                                    )}
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

export default BadgeSheild;
