import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView
} from 'react-native';
import createStyles from './style';
import getColors from '../../../../../../utilities/Color';
import Icon from 'react-native-vector-icons/FontAwesome';
import CountryCode from '../countryCode/CountryCode';
import ErrorMsg from '../errorMsg/ErrorMsg';
import Loader from '../loader/Loader';
import { useQuery } from 'react-query';
import { useDispatch, useSelector } from 'react-redux';
import { config } from '../../config';
import { getRequest, postRequest, saveDataInEnquiry } from '../../services/common.service';
import { addEnquiryToStore } from '../../store/reducers/enquiry.reducer';
import { TWENTY_FOUR_HOURS } from '../../lib/constant';
import { SvgUri } from 'react-native-svg';

function UpdateWhatsapp({ altMobileNumber, isWhatsappEnabled }) {
  const [countryCode, setCountryCode] = useState(null);
  const [PbCode, setPbCode] = useState(altMobileNumber.split("-")[0]);
  const [whatsappEditorPopup, setWhatsappEditorPopup] = useState(false);
  const [toggleCountryCode, setToggleCountryCode] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [number, setNumber] = useState(altMobileNumber.split("-")[1]);
  const [error, setError] = useState(false);
  const [whatsappEnabled, setWhatsappEnabled] = useState(isWhatsappEnabled);
  const [loading, setLoading] = useState(false);
  const [countryImage, setCountryImage] = useState(null);

  const { enquiryData = null, indianIp = null, enquiryID = null } = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const { isInternalIp } = indianIp;
  const dispatch = useDispatch();

  const { _url, endpoints } = config.api;
  const url = _url + endpoints.callingCode;

  const { data = [] } = useQuery({
    queryKey: [url],
    queryFn: () => getRequest(url),
    staleTime: TWENTY_FOUR_HOURS,
    onSuccess: (data) => {
      const PbCode = parseInt(altMobileNumber.split("-")[0]);
      const selectedCountryCode = data.find((country) => country.pbCountryId === PbCode);
      setCountryCode(selectedCountryCode?.callingCode);
      setCountryImage(selectedCountryCode?.img);
    }
  });

  const toggleWhatsappEditorPopup = () => setWhatsappEditorPopup(!whatsappEditorPopup);
  const handleCodeClick = () => setToggleCountryCode(!toggleCountryCode);

  const filterOptions = () =>
    data.filter((country) => country.name.toLowerCase().includes(searchText.toLowerCase()));

  const updateCountryCode = (item) => {
    setCountryCode(item.callingCode);
    setPbCode(item.pbCountryId);
    setCountryImage(item.img);
    setToggleCountryCode(false);
  };

  const onNumberChange = (text) => {
    const pattern =
      /^(((\+)?\d{1,3}[- ]?\(?\d\)?[- ]?\d{1,3})|(\(?\d{2,3}\)?))[- ]?(\d{3,4})[- ]?(\d{4})( x| ext\d{1,5})?$/;
    setNumber(text);
    setError(!pattern.test(text));
  };

  const updateWhatsappNumber = async () => {
    const payload = {
      countryCode: countryCode.toString(),
      mobileNumber: number
    };
    const saveDataPram = {
      altMobileNumber: `${PbCode}-${number}`,
      isWhatsappEnabled: whatsappEnabled ? 1 : 0
    };
    await validateWhatsappNumber(payload);
    await saveWhatsappNumber(saveDataPram);
    toggleWhatsappEditorPopup();
  };

  const validateWhatsappNumber = async (payload) => {
    try {
      await postRequest(_url + endpoints.validate_whatsapp_number, payload);
    } catch (e) {
      console.error('Validation error:', e);
    }
  };

  const saveWhatsappNumber = async (payload) => {
    try {
      setLoading(true);
      await saveDataInEnquiry(payload);
      const updatedEnquiry = enquiryData.map((enquiry) =>
        enquiry.enquiryId === enquiryID
          ? { ...enquiry, altMobileNumber: `${PbCode}-${number}`, isWhatsappEnabled: whatsappEnabled }
          : enquiry
      );
      dispatch(addEnquiryToStore(updatedEnquiry));
    } catch (e) {
      console.error('Save error:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <View>
      {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon name="whatsapp" size={24} color="#25D366" />
        <Text style={{ marginLeft: 8 }}>{`Get updates on WhatsApp ${countryCode}-${altMobileNumber.split("-")[1]}`}</Text>
        <View style={styles.editWhatsappFloating}>
          <TouchableOpacity onPress={toggleWhatsappEditorPopup}><Text>Edit</Text></TouchableOpacity>
        </View>
      </View> */}
      <View style={styles.whatsappRow}>
        <Icon name="whatsapp" size={20} color={styles.whatsappIconColor} />
        <Text style={styles.whatsappText}>
          {` Get updates on WhatsApp ${countryCode}- *****${altMobileNumber.slice(-4)}`}
        </Text>
        <TouchableOpacity onPress={toggleWhatsappEditorPopup}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={whatsappEditorPopup}
        transparent
        animationType="fade"
        onRequestClose={toggleWhatsappEditorPopup}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.floatingWhatsappMobile}>
            <ScrollView>
              <Text style={styles.modalTitle}>Update WhatsApp Number</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20 }}>
                <TouchableOpacity style={styles.countrySelector} onPress={handleCodeClick}>
                  {countryImage && <SvgUri uri={countryImage} />}
                  <Text style={styles.callingCodeText}>+{countryCode}</Text>
                </TouchableOpacity>
                <View style={{ width: '60%', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                  <TextInput
                    placeholder="Enter new WhatsApp number"
                    value={number}
                    onChangeText={onNumberChange}
                    keyboardType="phone-pad"
                    style={[styles.inputWithPadding, error && { borderColor: Colors.ERROR, borderWidth: 1 }]}
                  />
                  <View style={styles.radioSection}>
                    <TouchableOpacity
                      disabled={!!isInternalIp}
                      onPress={() => setWhatsappEnabled(!whatsappEnabled)}>
                      <View style={[styles.radioDots, whatsappEnabled && styles.radioDotsChecked]}>
                        <View style={[styles.radioDotCircle, whatsappEnabled && styles.radioDotCircleChecked]} />
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              {error && <ErrorMsg msg="Please enter valid number" />}

              {toggleCountryCode && (
                <CountryCode
                  options={searchText ? filterOptions() : data}
                  setCallingCode={setCountryCode}
                  filterCountryList={setSearchText}
                  closeCountryCode={handleCodeClick}
                  updateCountryCode={updateCountryCode}
                />
              )}
              <View style={styles.floatingButtonGroup}>
                <TouchableOpacity onPress={toggleWhatsappEditorPopup}>
                  <Text style={styles.cancelButton}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity disabled={error} onPress={updateWhatsappNumber}>
                  <Text style={styles.updateButton}>Update</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default UpdateWhatsapp;