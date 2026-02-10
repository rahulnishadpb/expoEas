import {useState, useCallback} from 'react';

const INITIAL_MODAL_STATE = {
  showAdd: false,
  showOtp: false,
  showPrimary: false,
  showDelete: false,
  type: 'mobile',
  value: '',
  index: null,
  otpRes: null,
  loading: false,
  deleteLoading: false,
};

const useContactModalState = () => {
  const [modalState, setModalState] = useState(INITIAL_MODAL_STATE);

  const updateModalState = useCallback(updates => {
    setModalState(prev => ({...prev, ...updates}));
  }, []);

  const openAddModal = useCallback(
    type => {
      updateModalState({showAdd: true, type, value: '', index: null});
    },
    [updateModalState],
  );

  const closeAddModal = useCallback(() => {
    updateModalState({showAdd: false, loading: false});
  }, [updateModalState]);

  const openOtpModal = useCallback(
    otpRes => {
      updateModalState({showOtp: true, otpRes});
    },
    [updateModalState],
  );

  const closeOtpModal = useCallback(() => {
    updateModalState({showOtp: false, otpRes: null, value: ''});
  }, [updateModalState]);

  const switchOtpToAddModal = useCallback(() => {
    // Step 1: Close OTP modal first
    setModalState(prev => ({
      ...prev,
      showOtp: false,
      otpRes: null,
      loading: false,
    }));

    // Step 2: Small delay to ensure OTP modal is fully closed
    // Then open Add modal (no animation so quick transition)
    setTimeout(() => {
      setModalState(prev => ({
        ...prev,
        showAdd: true,
      }));
    }, 100);
  }, []);

  const openPrimaryModal = useCallback(
    (type, index) => {
      updateModalState({type, index, showPrimary: true, value: ''});
    },
    [updateModalState],
  );

  const closePrimaryModal = useCallback(() => {
    updateModalState({showPrimary: false});
  }, [updateModalState]);

  const openDeleteModal = useCallback(
    (type, index) => {
      updateModalState({showDelete: true, type, index});
    },
    [updateModalState],
  );

  const closeDeleteModal = useCallback(() => {
    updateModalState({showDelete: false, deleteLoading: false});
  }, [updateModalState]);

  const setLoading = useCallback(
    loading => {
      updateModalState({loading});
    },
    [updateModalState],
  );

  const setDeleteLoading = useCallback(
    deleteLoading => {
      updateModalState({deleteLoading});
    },
    [updateModalState],
  );

  const setValue = useCallback(
    value => {
      updateModalState({value});
    },
    [updateModalState],
  );

  return {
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
    setLoading,
    setDeleteLoading,
    setValue,
  };
};

export default useContactModalState;

