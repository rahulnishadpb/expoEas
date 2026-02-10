import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';

// utils
import FormPrefillUtils from '../../../../utilities/FormPrefillUtils.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import getColors from '../../../../utilities/Color.js';

const LandingPopupUi = (props) => {
    const Colors = getColors();
    const { state, modifyState, json, renderField, renderFields } = props;

    const { enquiries, countryProductId } = useSelector((state) => state.quotesReducer);
    const userData = FormPrefillUtils.getUserDataFromEnquiry(enquiries);

    const { currentIndex, keys } = state;
    const { titleText, subTitleText, className = '', fields = [], header, footer } = json;

    const validateAllFields = (fields) => {
        const visibleFields = fields.filter((f) => f.reqParamName && ValidationUtils.isConstraintValid(f, userData, undefined, { ...state, [f.fieldId]: undefined }));

        if (visibleFields?.length > 0) {
            return visibleFields.every((f) => (ValidationUtils.validateField(f, state[f.fieldId], state)?.error ? false : true));
        }

        return false;
    };

    const preValidIndex = keys
        .slice(0, currentIndex)
        .reduceRight((p, c, i, arr) => (p != null ? p : validateAllFields(fields.filter((f) => f.key === c)) ? i : p), null);
    const field = fields.filter((f) => f.key === keys[currentIndex]);
    const hasNext = keys[currentIndex + 1];

    const { banner, footerText } = field[0] || {};

    return (
        <Modal
        visible={true}
        animationType="fade"
        transparent={true}
        statusBarTranslucent={true}
        onRequestClose={() => {}}
        >
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
            <StatusBar backgroundColor="transparent" translucent={true} />
            <View style={styles.LandingPopupUicssModalOverlay}>
                <View style={styles.LandingPopupUicssContainer}>
                    {/* Header - Fixed */}
                    {titleText && (
                        <View style={styles.LandingPopupUicssHeader}>
                            <TouchableOpacity
                                style={[
                                    styles.LandingPopupUicssBackBtn,
                                    (preValidIndex == null || preValidIndex == undefined) && styles.LandingPopupUicssHiddenBtn
                                ]}
                                onPress={() => modifyState('currentIndex', preValidIndex)}
                                activeOpacity={0.7}
                                disabled={preValidIndex == null || preValidIndex == undefined}
                            >
                                {preValidIndex != null && preValidIndex != undefined ? (
                                    <Icon name="arrow-back" size={24} color="#0065ff" />
                                ) : null}
                            </TouchableOpacity>
                            <Text style={styles.LandingPopupUicssHeaderText}>{titleText}</Text>
                            <TouchableOpacity
                                style={[
                                    styles.LandingPopupUicssNextBtn,
                                    !(validateAllFields(field) && hasNext) && styles.LandingPopupUicssHiddenBtn
                                ]}
                                onPress={() => modifyState('currentIndex', state.currentIndex + 1)}
                                activeOpacity={0.7}
                                disabled={!(validateAllFields(field) && hasNext)}
                            >
                                {validateAllFields(field) && hasNext && (
                                    <Icon name="arrow-forward" size={24} color="#0065ff" />
                                )}
                            </TouchableOpacity>
                            {header && renderField(header)}
                        </View>
                    )}
                    
                    {/* Scrollable Content */}
                    <ScrollView 
                        style={styles.LandingPopupUicssScrollView}
                        contentContainerStyle={styles.LandingPopupUicssScrollContent}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.LandingPopupUicssBody}>
                            <View style={styles.LandingPopupUicssInner}>
                                <View style={styles.LandingPopupUicssInCont}>
                                    {renderFields()}
                                    {footerText && <Text style={[styles.LandingPopupUicssFooterText]}>{footerText.text}</Text>}
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                    
                    {/* Sticky Submit Button */}
                    {footer ? <View style={styles.LandingPopupUicssStickyButtonContainer}>
                    {renderField(footer)}
                    </View> : null}
                </View>
            </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    LandingPopupUicssModalOverlay: {
        flex: 1,
        backgroundColor: '#e8e8e8bd',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    LandingPopupUicssContainer: {
        backgroundColor: '#ffffff',
        borderRadius: 8,
        maxHeight: '85%',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 10,
        paddingBottom: 8,
    },
    LandingPopupUicssScrollView: {
        // flex: 1,
    },
    LandingPopupUicssScrollContent: {
        flexGrow: 1,
        paddingBottom: 8,
    },
    LandingPopupUicssBody: {
        flex: 1,
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    LandingPopupUicssHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    LandingPopupUicssBackBtn: {
        padding: 8,
        borderRadius: 20,
        minWidth: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    LandingPopupUicssNextBtn: {
        padding: 8,
        borderRadius: 20,
        minWidth: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    LandingPopupUicssHiddenBtn: {
        width: 0,
        minWidth: 0,
        padding: 0,
        overflow: 'hidden',
    },
    LandingPopupUicssIconArrow: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    LandingPopupUicssHeaderText: {
        fontSize: 16,
        color: '#333',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 8,
        fontWeight: '600',
    },
    LandingPopupUicssInner: {
        flex: 1,
    },
    LandingPopupUicssInCont: {
        flex: 1,
        position: 'relative',
    },
    LandingPopupUicssFooterText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginTop: 16,
        lineHeight: 20,
    },
    LandingPopupUicssFooter: {
        marginTop: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    LandingPopupUicssStickyButtonContainer: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    LandingPopupUicssSubmitButton: {
        backgroundColor: '#ff6b35',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#ff6b35',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    LandingPopupUicssSubmitButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default LandingPopupUi;
