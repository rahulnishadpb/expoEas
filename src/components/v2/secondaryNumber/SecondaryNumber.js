import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import ButtonWithStaticIcon from '../../../common/v2/button/Buttons';
import InputWhatsAppNumber from '../quetionContainer/queTypes/input/InputWhatsAppNumber';
import LinkInput from '../quetionContainer/queTypes/link/LinkInput';
import {indivisuallScreenQuetion} from '../quetionContainer/Reducer';
import {getCountryList, isValidWhatsapp} from './api/secondarynumberApiCall';
import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import {useMemo} from 'react';
import createStyles from './style';
import Strings from '../../../utilities/Strings';

const SecondaryNumber = ({isEdit = false, refUrl}) => {
  const style = useMemo(() => createStyles(), []);
  const [modalVisible, setModalVisible] = useState(!!isEdit);
  const [state, setState] = useState(null);
  const [isWhatsappNumber, setIsWhatsappNumber] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const dispatch = useDispatch();
  const states = useSelector(state => state.quetion);

  const getWhatsappNumber = value => {
    setState(value);
    if (value && value.mobileNumber && value.mobileNumber.length > 0) {
      // Check if the number meets minimum length requirements based on calling code
      const callingCode = value.countryCode;
      let minLength = 5; // default minimum

      if (callingCode === '971') {
        minLength = 9; // UAE requires 9 digits
      } else {
        minLength = 5; // Other countries minimum 5 digits
      }

      if (value.mobileNumber.length >= minLength) {
        setIsWhatsappNumber(true);
        setErrorMsg('');
      } else {
        setIsWhatsappNumber(false);
        setErrorMsg('Please enter a valid mobile number');
      }
    } else {
      setIsWhatsappNumber(false);
      setErrorMsg('Please enter a valid mobile number');
    }
  };

  useEffect(() => {
    setModalVisible(!!isEdit);
  }, [isEdit]);

  const onUpdateHandler = () => {
    let param = {...state};
    delete param.pbCountryId;
    isValidWhatsapp(param, refUrl)
      .then(res => {
        console.warn(res);
        if (!res.isWhatsappAvailable) {
          setIsWhatsappNumber(false);
          setErrorMsg('The number is not registered on WhatsApp');
        } else {
          setIsWhatsappNumber(true);
          setErrorMsg('');
          setModalVisible(!modalVisible);
          if (states.isWhatsappEnabled) {
            dispatch(
              indivisuallScreenQuetion({
                altMobileNumber: `${state.pbCountryId}-${state.mobileNumber}`,
                countryCode: param.countryCode,
                pbCountryId: state.pbCountryId,
              }),
            );
          }
        }
      })
      .catch(err => {
        setModalVisible(!modalVisible);
        console.log(err);
      });
  };

  const onCancel = () => {
    setModalVisible(false);
    setErrorMsg('');
  };

  return (
    modalVisible && (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <TouchableOpacity
          activeOpacity={1}
          style={style.backdrop}
          onPress={() => setModalVisible(!modalVisible)}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'position' : null}
          keyboardVerticalOffset={Platform.OS === 'ios' ? -520 : 0}>
          <View style={style.modalView}>
            <View style={style.titleContainer}>
              <Text style={style.enterTitle}>
                {Strings.ENTER_YOUR_WHATSAPP}
              </Text>
            </View>

            <View style={style.inputContainer}>
              <InputWhatsAppNumber
                getValue={getWhatsappNumber}
                getCountryList={getCountryList}
                value={
                  states['altMobileNumber']?.split('-')[1] ||
                  states['mobileNumber']
                }
                calligCodePin={states['countryCode']}
                refUrl={refUrl}
              />
              {!isWhatsappNumber && (
                <View>
                  <Text style={style.errorMsg}>{errorMsg}</Text>
                </View>
              )}
            </View>

            <View style={style.buttonContainer}>
              <ButtonsCheckout
                onPress={onUpdateHandler}
                title="Update"
                disabled={!isWhatsappNumber}
              />
              <TouchableOpacity onPress={onCancel}>
                <Text style={style.cancelButtonText}>{Strings.CANCEL}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    )
  );
};

export default SecondaryNumber;
