import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ClaimsDetailsForm from './ClaimsDetailsForm';
import HeaderBackAndTitle from '../header/HeaderBackAndTitle';
import PolicyCard from '../shared/components/PolicyCard';
import createStyles from './style';
import Strings from '../../../utilities/Strings';

// Constants
const TERMS_CONDITIONS_URL = 'https://cdn.policybazaar.ae/email_images/terms-conditions.pdf';

const STEPS = [
  {
    id: 1,
    content: 'File or notify Policybazaar.ae of your claim within 72 hours of the incident.',
    showButton: true,
  },
  {
    id: 2,
    content: 'Update your claim reference number to become eligible for the excess amount waiver.',
  },
  {
    id: 3,
    content: 'Excess Amount Waiver: After submitting the claim details, upload the claim settlement receipt and provide your bank details to receive the excess transfer (up to AED 1000).',
  },
];

// Sub-components
const StepItem = React.memo(({ step, isLast, onButtonPress, style }) => (
  <View style={style.stepItem}>
    <View style={style.stepIndicator}>
      <View style={style.stepNumberCircle}>
        <Text style={style.stepNumberText}>{step.id}</Text>
      </View>
      {!isLast && <View style={style.stepConnector} />}
    </View>
    <View style={style.stepContent}>
      <Text style={style.stepText}>{step.content}</Text>
      {step.showButton && (
        <TouchableOpacity style={style.actionButton} onPress={onButtonPress} activeOpacity={0.7}>
          <Text style={style.actionButtonText}>Notify/File a Claim</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
));

const StepsSection = React.memo(({ onButtonPress, style }) => (
  <View style={style.stepsCard}>
    {STEPS.map((step, index) => (
      <StepItem
        key={step.id}
        step={step}
        isLast={index === STEPS.length - 1}
        onButtonPress={onButtonPress}
        style={style}
      />
    ))}
  </View>
));

const NoteSection = React.memo(({ style }) => (
  <View style={style.noteCard}>
    <Text style={style.noteText}>
      <Text style={style.noteBold}>Note: </Text>
      This must be submitted to Policybazaar.ae within 15 days of your car insurance claim settlement.
    </Text>
  </View>
));

const TermsSection = React.memo(({ onPress, style }) => (
  <View style={style.termsContainer}>
    <Text style={style.termsText}>
      To view the detailed Terms & Conditions,{' '}
      <Text style={style.termsLink} onPress={onPress}>click here.</Text>
    </Text>
  </View>
));

// Main Component
const ClaimDetailsPage = ({ route }) => {
  const { item } = route.params;
  const { ticketDetails = [] } = item;
  const [{ ticketDetailsId = null } = {}] = ticketDetails || [];

  const navigation = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleBackPress = useCallback(() => {
    isFormVisible ? setIsFormVisible(false) : navigation.goBack();
  }, [isFormVisible, navigation]);

  const handleFileClaimPress = useCallback(() => {
    setIsFormVisible(true);
  }, []);

  const handleTermsPress = useCallback(() => {
    Linking.openURL(TERMS_CONDITIONS_URL);
  }, []);

  const showForm = isFormVisible || ticketDetailsId;

  const listData = useMemo(() => [
    { type: 'steps' },
    { type: 'note' },
    { type: 'terms' },
  ], []);

  const renderItem = useCallback(({ item: listItem }) => {
    switch (listItem.type) {
      case 'steps':
        return <StepsSection onButtonPress={handleFileClaimPress} style={style} />;
      case 'note':
        return <NoteSection style={style} />;
      case 'terms':
        return <TermsSection onPress={handleTermsPress} style={style} />;
      default:
        return null;
    }
  }, [handleFileClaimPress, handleTermsPress, style]);

  const keyExtractor = useCallback((listItem) => listItem.type, []);

  console.log('item1111', item, route.params);
  return (
    <SafeAreaView style={style.container}>
      <HeaderBackAndTitle title={Strings.CLAIMS} onBackPress={handleBackPress} />

      {showForm ? (
        <ClaimsDetailsForm item={item} />
      ) : (
        <KeyboardAvoidingView
          style={style.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
          <FlatList
            data={listData}
            renderItem={renderItem}
            ListHeaderComponent={() => <View style={style.policyCardContainer}>
              <PolicyCard item={item} disabled={false} />
            </View>}
            keyExtractor={keyExtractor}
            contentContainerStyle={style.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          />
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
};

export default React.memo(ClaimDetailsPage);
