import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import ValidationUtils from '../../../../../utilities/ValidationUtils.js';
import Icons from '../../../../../utilities/IconsV2.js';

const ButtonGroup = (props) => {

    console.log('ButtonGroup props', props);
    const { field, onChange, options, style } = props;
    const { value, fieldId, searchText = null, showImg = false, className } = field;

    // State to control search visibility
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleChange = (option) => {
        onChange(option, fieldId);
    };

    const handleOtherNationalitiesClick = () => {
        setIsSearchVisible(!isSearchVisible);
        if (!isSearchVisible) {
            setSearchQuery(''); // Clear search when opening
        }
    };

    const handleSearchChange = (text) => {
        setSearchQuery(text);
    };

    // Filter options based on search query and visibility
    const filteredOptions = useMemo(() => {
        let filtered = options;

        // Apply search filter if search is visible and has query
        if (isSearchVisible && searchQuery.trim()) {
            filtered = options?.filter(option =>
                option.name?.toLowerCase().includes(searchQuery.toLowerCase())
            ) || [];
        }

        // Limit to 9 items when search is not visible AND searchText is available
        if (!isSearchVisible && searchText) {
            filtered = filtered?.slice(0, 9) || [];
        }

        return filtered;
    }, [options, searchQuery, isSearchVisible, searchText]);

    const isChecked = [ValidationUtils.checkValueExists(value?.id) ? value.id : value];

    return (
        <>
            {isSearchVisible && (
                <View style={styles.searchSection}>
                    <Image source={Icons.IC_SEARCH_COLOR} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder='Search'
                        value={searchQuery}
                        onChangeText={handleSearchChange}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>
            )}
            <View style={[className && styles[className]]}>
                {filteredOptions?.map((data) => {
                    const isSelected = data.id == isChecked?.[0];
                    return (
                        <TouchableOpacity
                            key={data.id}
                            style={[styles.btnsItem, isSelected && styles.isSelected]}
                            onPress={() => handleChange(data)}
                            activeOpacity={0.7}
                        >
                            {showImg && data?.img && <Image source={data.img} style={styles.btnImage} />}
                            <Text style={[styles.btnText, isSelected && styles.btnTextSelected]}>
                                {data.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
            {searchText && !isSearchVisible && (
                <View style={styles.otherButtonContainer}>
                    <TouchableOpacity
                        style={styles.buttonOther}
                        onPress={handleOtherNationalitiesClick}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.buttonOtherText}>Other Nationalities</Text>
                    </TouchableOpacity>
                </View>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    searchSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 16,
    },

    searchInput: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 8,
        fontSize: 14,
        color: '#333',
    },
    btnsWrap: {
        flexDirection: 'column',
        gap: 12,
    },
    btnsWrapperOneRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        flexWrap: 'wrap',
    },
    withSearch: {
        marginTop: 8,
    },
    btnsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 30,
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        borderWidth: 1.5,
        borderColor: '#E0E0E0',
        minHeight: 36,
        minWidth: 100,
    },
    isSelected: {
        backgroundColor: '#E3F2FD',
        borderColor: '#2196F3',
        borderWidth: 2,
    },
    btnImage: {
        width: 24,
        height: 24,
        marginRight: 10,
    },
    btnText: {
        fontSize: 14,
        color: '#2C3E50',
        fontWeight: '500',
    },
    btnTextSelected: {
        color: '#1E88E5',
        fontWeight: '600',
    },
    otherButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
        marginTop: 12,
    },
    buttonOther: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        backgroundColor: '#FFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2196F3',
    },
    buttonOtherText: {
        fontSize: 14,
        color: '#2196F3',
        fontWeight: '500',
    },
    searchIcon: {
        width: 20,
        height: 20,
        marginRight: 8,
    },
});

export default ButtonGroup;
