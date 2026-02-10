import React, {useState, useEffect, useMemo, useCallback, useRef} from 'react';
import {View, FlatList} from 'react-native';
import getColors from '../../../../../utilities/Color';
import Strings from '../../../../../utilities/Strings';
import createStyles from './styles';
import AddMobileModal from '../AddMobileModal/AddMobileModal';
import VerifyOtpModal from '../VerifyOtpModal/VerifyOtpModal';
import SetPrimaryModal from '../SetPrimaryModal/SetPrimaryModal';
import DeleteModal from '../DeleteModal/DeleteModal';
import StickyFooterContainer from '../StickyFooterContainer';
import Loader from '../../../../../common/v2/loader/Loader';
import {sendProfileOtp} from '../../api/profileApi';
import {useProfileContext} from '../../context/ProfileContext';
import {initializeContactData} from '../../hooks/useProfile';
import ContactListItem from './ContactListItem';
import useContactModalState from './useContactModalState';
import {
  createContactPayload,
  setPrimaryAtIndex,
  deleteAtIndex,
  OTP_MODAL_DELAY_MS,
  buildFlatListData,
} from './contactUtils';
import {encryptMessage} from '../../../../../api/EncValue';

const FLATLIST_CONFIG = {
  showsVerticalScrollIndicator: false,
  keyboardShouldPersistTaps: 'handled',
  removeClippedSubviews: true,
  maxToRenderPerBatch: 10,
  windowSize: 10,
};

// Stable key extractor - defined outside component to avoid recreation
const keyExtractor = item => item.id;

// Helper to compare contact arrays
const areContactsEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((item, index) => {
    const other = arr2[index];
    return item.value === other.value && item.isPrimary === other.isPrimary;
  });
};

const ContactDetailsForm = ({selectedTab}) => {
  const Colors = getColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const [mobileNumbers, setMobileNumbers] = useState([]);
  const [emails, setEmails] = useState([]);
  const [noChangeMessage, setNoChangeMessage] = useState(null);

  // Refs for tracking state without triggering re-renders
  const deleteByIdsRef = useRef([]);
  const originalDataRef = useRef({mobileNumbers: [], emails: []});
  // Track if there are unsaved local changes (e.g., newly added contacts)
  const hasUnsavedChangesRef = useRef(false);

  const {
    modalState,
    updateModalState,
    openAddModal,
    closeAddModal,
    openOtpModal,
    closeOtpModal,
    switchOtpToAddModal,
    openPrimaryModal,
    closePrimaryModal,
    openDeleteModal,
    closeDeleteModal,
  } = useContactModalState();

  const {profileData, updateProfile, loading, error, success} =
    useProfileContext();

  // Initialize contacts from profile data
  useEffect(() => {
    if (!profileData) return;

    // Skip re-initialization if user has unsaved local changes
    // This prevents newly added contacts from being overwritten by stale API data
    if (hasUnsavedChangesRef.current) {
      return;
    }

    const {mobileNumbers: mobiles, emailList} =
      initializeContactData(profileData);

    setMobileNumbers(mobiles);
    setEmails(emailList);
    deleteByIdsRef.current = [];
    originalDataRef.current = {mobileNumbers: mobiles, emails: emailList};
  }, [profileData]);

  // Save contacts to API
  const saveContacts = useCallback(
    async (mobiles, emailList, deletedIds = []) => {
      const payload = createContactPayload(mobiles, emailList, deletedIds);

      // Pass local contact data to updateProfile to prevent stale API response
      // from overwriting our local changes (especially deletions)
      const localContactData = {
        mobileNumbers: mobiles,
        emails: emailList,
      };

      const isSuccess = await updateProfile(
        payload,
        selectedTab,
        localContactData,
      );

      if (isSuccess) {
        setMobileNumbers(mobiles);
        setEmails(emailList);
        deleteByIdsRef.current = [];
        // Update original data ref to reflect the saved state
        originalDataRef.current = {mobileNumbers: mobiles, emails: emailList};
        // Clear unsaved changes flag after successful save
        hasUnsavedChangesRef.current = false;
      }

      return isSuccess;
    },
    [updateProfile, selectedTab],
  );

  // Check if contact data changed from original
  const hasDataChanged = useCallback(() => {
    // If we have unsaved changes flag set, data has definitely changed
    if (hasUnsavedChangesRef.current) {
      return true;
    }
    const {mobileNumbers: origMobiles, emails: origEmails} =
      originalDataRef.current;
    return (
      !areContactsEqual(mobileNumbers, origMobiles) ||
      !areContactsEqual(emails, origEmails)
    );
  }, [mobileNumbers, emails]);

  // Submit form handler
  const submitForm = useCallback(() => {
    setNoChangeMessage(null);

    if (!hasDataChanged()) {
      setNoChangeMessage(Strings.PROFILE_NO_DATA_UPDATED || 'No data updated');
      return;
    }
    saveContacts(mobileNumbers, emails, deleteByIdsRef.current);
  }, [mobileNumbers, emails, saveContacts, hasDataChanged]);

  // OTP handlers
  const handleSendOtp = useCallback(
    value => {
      const {type} = modalState;
      updateModalState({value, showAdd: false, loading: true});

      const otpBody =
        type === 'mobile'
          ? {mobileNumber: encryptMessage(value)}
          : {email: value};

      sendProfileOtp(otpBody)
        .then(res => {
          updateModalState({loading: false});
          if (res?.success) {
            setTimeout(() => openOtpModal(res), OTP_MODAL_DELAY_MS);
          } else {
            console.error('OTP Error:', res?.message || 'Failed to send OTP');
          }
        })
        .catch(err => {
          updateModalState({loading: false});
          console.error('OTP Error:', err?.message || 'Request failed');
        });
    },
    [modalState, updateModalState, openOtpModal],
  );

  const handleVerifySuccess = useCallback(
    verifiedValue => {
      const {type} = modalState;
      const newContact = {value: verifiedValue, isPrimary: false};

      // Mark that we have unsaved changes - prevents profileData refresh from overwriting
      hasUnsavedChangesRef.current = true;

      // Add to local state only - user will click "Save" to persist to API
      if (type === 'mobile') {
        setMobileNumbers(prev => [...prev, newContact]);
      } else {
        setEmails(prev => [...prev, newContact]);
      }

      closeOtpModal();
    },
    [modalState, closeOtpModal],
  );

  // Primary contact handler - uses functional update to avoid stale state
  const handleConfirmPrimary = useCallback(() => {
    const {type, index} = modalState;
    const setter = type === 'mobile' ? setMobileNumbers : setEmails;
    // Mark that we have unsaved changes
    hasUnsavedChangesRef.current = true;
    setter(prev => setPrimaryAtIndex(prev, index));
    closePrimaryModal();
  }, [modalState, closePrimaryModal]);

  // Delete contact handler
  const handleConfirmDelete = useCallback(async () => {
    const {type, index} = modalState;
    updateModalState({deleteLoading: true});

    const isMobile = type === 'mobile';
    const sourceList = isMobile ? mobileNumbers : emails;
    const itemToDelete = sourceList[index];
    const updatedList = deleteAtIndex(sourceList, index);

    // Validate deletion is allowed
    if (!updatedList) {
      updateModalState({showDelete: false, deleteLoading: false});
      return;
    }

    // Track deleted ID for API
    if (itemToDelete?.id) {
      deleteByIdsRef.current = [...deleteByIdsRef.current, itemToDelete.id];
    }

    const updatedMobiles = isMobile ? updatedList : mobileNumbers;
    const updatedEmails = isMobile ? emails : updatedList;

    await saveContacts(updatedMobiles, updatedEmails, deleteByIdsRef.current);
    updateModalState({showDelete: false, deleteLoading: false});
  }, [modalState, mobileNumbers, emails, saveContacts, updateModalState]);

  // Memoized FlatList data
  const flatListData = useMemo(
    () => buildFlatListData(mobileNumbers, emails, Strings),
    [mobileNumbers, emails],
  );

  // Memoized list item counts to prevent unnecessary re-renders
  const listCounts = useMemo(
    () => ({
      mobileNumbersLength: mobileNumbers.length,
      emailsLength: emails.length,
    }),
    [mobileNumbers.length, emails.length],
  );

  const renderListItem = useCallback(
    ({item}) => (
      <ContactListItem
        item={item}
        mobileNumbersLength={listCounts.mobileNumbersLength}
        emailsLength={listCounts.emailsLength}
        onOpenPrimaryModal={openPrimaryModal}
        onOpenDeleteModal={openDeleteModal}
        onOpenAddModal={openAddModal}
        styles={styles}
      />
    ),
    [listCounts, openPrimaryModal, openDeleteModal, openAddModal, styles],
  );

  // Derived values - simple computations don't need useMemo
  const message = noChangeMessage || success || error;
  const isSuccess = Boolean(success || noChangeMessage);

  // Memoize contentContainerStyle to prevent object recreation
  const contentContainerStyle = useMemo(
    () => ({paddingBottom: message ? 130 : 100}),
    [message],
  );

  return (
    <>
      <View style={styles.container}>
        <FlatList
          data={flatListData}
          renderItem={renderListItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={contentContainerStyle}
          {...FLATLIST_CONFIG}
        />
      </View>

      <StickyFooterContainer
        message={message}
        isSuccess={isSuccess}
        loading={loading}
        onSavePress={submitForm}
        styles={styles}
      />

      <AddMobileModal
        visible={modalState.showAdd}
        onClose={closeAddModal}
        onSendOtp={handleSendOtp}
        loading={modalState.loading}
        type={modalState.type}
      />

      <VerifyOtpModal
        visible={modalState.showOtp}
        onClose={closeOtpModal}
        onVerifySuccess={handleVerifySuccess}
        value={modalState.value}
        type={modalState.type}
        onResendOtp={handleSendOtp}
        otpModalRes={modalState.otpRes}
        onEditNumber={switchOtpToAddModal}
      />

      <SetPrimaryModal
        visible={modalState.showPrimary}
        onClose={closePrimaryModal}
        onConfirm={handleConfirmPrimary}
        type={modalState.type}
      />

      <DeleteModal
        visible={modalState.showDelete}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
        loading={modalState.deleteLoading}
        type={modalState.type}
      />

      {/* Loader shown during OTP send transition (after AddMobileModal closes, before OTP modal opens) */}
      {modalState.loading && !modalState.showAdd && !modalState.showOtp && (
        <Loader isLoader={true} />
      )}
    </>
  );
};

export default React.memo(ContactDetailsForm);
