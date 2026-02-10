import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useSelector } from 'react-redux';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import Icons from '../../../utilities/IconsV2.js';

const MemberBreakup = ({ quote }) => {
    const { enquiries } = useSelector((state) => state.quotesReducer);

    const getMemberName = (member) => {
        if (enquiries?.length) {
            const memberEnquiry = enquiries.find(e => e.enquiryId === member.enquiryId);
            return memberEnquiry?.relationship?.displayName || '';
        }
        return '';
    };

    const formatPremium = (member) => {
        return member?.showPriceOnRequest
            ? 'Price on Request'
            : `AED ${member.discountedPremium}`;
    };

    const getTooltipText = (membersBreakup) => {
        return membersBreakup.map((member) => {
            const name = getMemberName(member);
            const premium = formatPremium(member);
            return `${name}: ${premium}`;
        });
    };

    if (!quote.membersBreakup || quote.membersBreakup.length <= 1) {
        return null;
    }

    const tooltipText = getTooltipText(quote.membersBreakup);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Member Premium</Text>
            <CustomTooltip text={tooltipText} width={200}>
                <Image
                    source={Icons.IC_INFORMATION}
                    style={styles.icon}
                    resizeMode="contain"
                />
            </CustomTooltip>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 4,
    },
    title: {
        fontSize: 12,
        color: '#333',
        marginRight: 4,
    },
    icon: {
        width: 14,
        height: 14,
        marginLeft: 2,
    },
});

export default MemberBreakup;
