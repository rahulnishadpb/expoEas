import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useQuery } from 'react-query';
import { getRequest } from '../../../../../../services/common.service';
import { TWENTY_FOUR_HOURS } from '../../../../../../lib/constant';
import { useSelector } from 'react-redux';

import createStyles from './style';



function IsdMobile({ field, handleChange, value, error }) {
  const { label, fieldId, info, fetchOptions } = field;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const styles = useMemo(() => createStyles(), []);

  const [callingCode, setCallingCode] = useState('971');
  const [number, setNumber] = useState(value);
  const [toggleCountryCode, setToggleCountryCode] = useState(false);
  const [searchText, setSearchText] = useState('');

  const { data = [], isLoading } = useQuery({
    queryKey: [fetchOptions.url],
    queryFn: () => getRequest(fetchOptions?.url),
    staleTime: TWENTY_FOUR_HOURS,
  });

  const options = !isLoading ? data : [];

  useEffect(() => {
    if (!value) {return;}
    const parts = value.split('-');
    setCallingCode(parts[0]);
    setNumber(parts[1]);
  }, [value]);

  const filterOptions = () => {
    return options.filter((country) =>
      country.name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const updateCountryCode = (item) => {
    setCallingCode(item.callingCode);
    setToggleCountryCode(false);
    setSearchText('');
  };

  const onChange = (text) => {
    setNumber(text);
    handleChange(`${callingCode}-${text}`, fieldId);
  };

  const closeModal = () => {
    setToggleCountryCode(false);
    setSearchText('');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={[styles.container, error && styles.errorContainer]}>
        <Text style={styles.label}>
          {info && (
            <Text style={styles.info}> ℹ️</Text>
          )}
        </Text>

        <View style={styles.row}>
          <TouchableOpacity onPress={() => setToggleCountryCode(true)} style={styles.codeContainer}>
            <Text style={styles.codeText}>+{callingCode} ▼</Text>
          </TouchableOpacity>

          <TextInput
            style={[styles.input, error && styles.errorInput]}
            placeholder={label}
            value={number ?? ''}
            onChangeText={onChange}
            keyboardType="phone-pad"
          />
        </View>

        {!!error && <Text style={styles.errorMsg}>{error}</Text>}

        <Modal visible={toggleCountryCode} transparent animationType="slide">
          <TouchableWithoutFeedback onPress={closeModal}>
            <View style={styles.modalOverlay} />
          </TouchableWithoutFeedback>

          <View style={styles.modalContainer}>
            <TextInput
              placeholder="Search country"
              style={styles.searchInput}
              value={searchText}
              onChangeText={setSearchText}
            />
            <FlatList
              data={searchText ? filterOptions() : options}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => updateCountryCode(item)}
                >
                  <Text>{item.name} (+{item.callingCode})</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Modal>
      </View>
    </TouchableWithoutFeedback>
  );
}

export default IsdMobile;

