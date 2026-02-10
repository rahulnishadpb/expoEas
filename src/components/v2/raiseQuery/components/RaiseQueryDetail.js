import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import RaiseQueryPolicyCard from './RaiseQueryPolicyCard';
import StickyFooterContainer from '../../profilev2/components/StickyFooterContainer';
import Strings from '../../../../utilities/Strings';
import HeaderBackAndTitle from '../../header/HeaderBackAndTitle';
import createStyles from '../style';
import { raiseQueryJson } from '../config/RaiseQueryJson';
import Field from '../../../../form/Field';
import { useForm } from '../../../../hooks/use-form.hook';
import { submitRaiseQuery } from '../api/raiseQueryApiCall';
import Loader from '../../../../common/v2/loader/Loader';

const RaiseQueryDetail = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const { item: policyItem } = route.params || {};
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const style = useMemo(() => createStyles(), []);

    // Initialize form with raiseQueryJson, syncing with Redux state and policy data
    const initialFormState = useMemo(() => {
        return raiseQueryJson.map(field => {
            const fieldConfig = { ...field };

            // Update dependencies with values from policyItem
            if (field.dependencies) {
                fieldConfig.dependencies = field.dependencies.map((dependency) => {
                    const dependencyValue = policyItem?.[dependency.id] || '';
                    return { ...dependency, value: dependencyValue };
                });
            }
            
            // Replace URL parameters with values from dependencies
            if (fieldConfig.fetchOptions?.url && fieldConfig.dependencies) {
                // Check if all dependency values are present
                const allDependenciesHaveValues = fieldConfig.dependencies.every(
                    dependency => dependency.value && dependency.value !== ''
                );
                
                if (allDependenciesHaveValues) {
                    let url = fieldConfig.fetchOptions.url;
                    
                    // Replace each dependency placeholder in URL with its value
                    fieldConfig.dependencies.forEach(dependency => {
                        const placeholder = `:${dependency.id}`;
                        const value = dependency.value || '';
                        url = url.replace(placeholder, value);
                    });
                    
                    fieldConfig.fetchOptions = {
                        ...fieldConfig.fetchOptions,
                        url: url,
                    };
                } else {
                    // If any dependency value is empty, disable fetch
                    fieldConfig.fetch = false;
                }
            }
            
            return fieldConfig;
        });
    }, [policyItem]);

    const { state: formState, handleChange, handleSubmit } = useForm(initialFormState);

    // Helper function to get dependency value
    const getDependencyValue = useCallback((dependencyId) => {
        // First check formState for the dependency field
        const dependencyField = formState.find(f => f.fieldId === dependencyId);
        if (dependencyField) {
            // Handle dropdown values (objects with id)
            const value = dependencyField.value;
            return typeof value === 'object' && value !== null && 'id' in value 
                ? value.id 
                : value;
        }
        // Fallback to policyItem
        return policyItem?.[dependencyId] || '';
    }, [formState, policyItem]);

    // Form validation - read from form state
    const isFormValid = useMemo(() => {
        const concernField = formState.find(f => f.fieldId === 'parentIssueId');
        const issueField = formState.find(f => f.fieldId === 'issue');
        const commentField = formState.find(f => f.fieldId === 'comment');

        const hasPbLead = !!policyItem?.pbMatrixLeadId;
        const hasConcern = !!(concernField?.value && (!concernField?.error));
        const hasIssue = !!(issueField?.value && (!issueField?.error));
        const hasComment = typeof commentField?.value === 'string' && commentField.value.trim().length > 0 && (!commentField?.error);

        return hasPbLead && hasConcern && hasIssue && hasComment;
    }, [formState]);
    // Memoized form submit handler - receives validated form state from handleSubmit
    const handleFormSubmit = useCallback(
        (validatedFormState) => {
            const payload = {};
            validatedFormState.forEach(item => {
                const {fieldId, value} = item;
                // Handle dropdown values (objects with id)
                if (typeof value === 'object' && value !== null && 'id' in value) {
                    payload[fieldId] = value?.id;
                } else {
                    payload[fieldId] = value;
                }
            });

            console.log('payload1111', payload, validatedFormState);
            const apiPayload = {
                issueId: payload?.issue,
                subject: payload?.comment,
                leadId: policyItem?.pbMatrixLeadId,
                productId: policyItem?.pbProductId,
            };

            // Validate that all required fields are present (same check as useFormSubmission)
            const hasRequiredFields = (apiPayload.leadId || apiPayload.productId) &&
                apiPayload.issueId &&
                apiPayload.subject;

            if (!hasRequiredFields) {
                setErrorMessage("Please fill all required fields");
                return;
            }

            setIsLoading(true);
            submitRaiseQuery(apiPayload).then(response => {
                setIsLoading(false);
                if (response.TicketDetailsID) {
                    handleGoBack();
                } else {
                    setErrorMessage("Something went wrong");
                }
            }).catch(error => {
                setIsLoading(false);
                setErrorMessage(error?.message);
            });
        },
        [policyItem, navigation],
    );

    // Handle submit button press
    const handleSubmitPress = useCallback(() => {
        handleSubmit(handleFormSubmit(formState));
    }, [handleSubmit, handleFormSubmit]);

    const handleGoBack = useCallback(() => {
        navigation.goBack();
    }, [navigation]);

    // Memoize ListHeaderComponent to prevent unnecessary re-renders
    const ListHeaderComponent = useMemo(
        () => (
            <View style={style.listHeaderContainer}>
                <RaiseQueryPolicyCard
                    item={policyItem}
                    renderRowData={policyItem?.renderRowData || []}
                    showArrow={false}
                />
            </View>
        ),
        [policyItem, style.listHeaderContainer]
    );

    // Render form field item
    const renderItem = useCallback(
        ({ item: field }) => {
            // Create a field copy with updated URL based on current dependency values
            const fieldWithUpdatedUrl = { ...field };
            
            // Update URL if field has dependencies and fetchOptions
            if (field.dependencies && field.fetchOptions?.url) {
                // Get all dependency values
                const dependencyValues = field.dependencies.map(dependency => ({
                    id: dependency.id,
                    value: getDependencyValue(dependency.id),
                }));
                
                // Check if all dependency values are present
                const allDependenciesHaveValues = dependencyValues.every(
                    dep => dep.value && dep.value !== ''
                );
                
                if (allDependenciesHaveValues) {
                    let url = field.fetchOptions.url;
                    
                    // Replace each dependency placeholder in URL with current value
                    dependencyValues.forEach(dependency => {
                        const placeholder = `:${dependency.id}`;
                        url = url.replace(placeholder, String(dependency.value));
                    });
                    
                    // Update fetchOptions with new URL
                    fieldWithUpdatedUrl.fetchOptions = {
                        ...field.fetchOptions,
                        url: url,
                    };
                    // Ensure fetch is enabled
                    fieldWithUpdatedUrl.fetch = true;
                } else {
                    // If any dependency value is empty, disable fetch
                    fieldWithUpdatedUrl.fetch = false;
                }
            }
            
            return (
                <Field
                    key={field.fieldId}
                    {...fieldWithUpdatedUrl}
                    onChange={handleChange(field.fieldId)}
                />
            );
        },
        [handleChange, getDependencyValue]
    );

    // Key extractor for form fields
    const keyExtractor = useCallback(
        (item, index) => item.fieldId || `field-${index}`,
        []
    );


    console.log('payload1111 onChange', formState);

    return (
        <SafeAreaView style={style.safeArea} edges={['top']}>
            <View style={style.screenContainer}>
                <HeaderBackAndTitle title={Strings.RAISE_QUERY} onBackPress={handleGoBack} />
                {isLoading && <Loader overlay={true}/>}

                <FlatList
                    data={formState}
                    renderItem={renderItem}
                    keyExtractor={keyExtractor}
                    ListHeaderComponent={ListHeaderComponent}
                    contentContainerStyle={style.detailsSection}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                    keyboardShouldPersistTaps="handled"
                />
                
                <StickyFooterContainer
                        isButtonDisabled={!isFormValid}
                        loading={isLoading}
                        onSavePress={handleSubmitPress}
                        buttonText={Strings.SUBMIT || 'SUBMIT'}
                        message={errorMessage}
                    />
            </View>
        </SafeAreaView>
    );
};

RaiseQueryDetail.displayName = 'RaiseQueryDetail';

export default React.memo(RaiseQueryDetail);
