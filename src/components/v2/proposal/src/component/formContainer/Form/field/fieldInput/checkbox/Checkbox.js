import React, { memo, useMemo } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import { TWENTY_FOUR_HOURS } from '../../../../../../lib/constant';
import { getRequest } from '../../../../../../services/common.service';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import Tooltip from '../../../../../tooltip/Tooltip';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './style';

function Checkbox({ field, handleChange, value, error }) {
  const { label, fieldId, fieldType, info, fetch, fetchOptions, validations = [] } = field;
  const enquiries = useSelector(state => state.enquiry.enquiryData[0] ?? {});

  let url = getUrl();

  const { data = [] } = useQuery({
    queryKey: [url],
    queryFn: () => getRequest(url),
    enabled: !!url,
    staleTime: TWENTY_FOUR_HOURS,
  });

  function getUrl() {
    if (!fetch) return;
    let url = fetchOptions.url;
    if (!url) return;
    if (field.fetchOptions.param.length) {
      for (const key of field.fetchOptions.param) {
        url = url.replace(`:${key}`, typeof enquiries[key] !== 'object' ? enquiries[key] : enquiries[key]?.id);
      }
    }
    return url;
  }

  function handleCheckboxValue(selectedOption) {
    let updatedValue = value ? [...value] : [];
    const index = updatedValue.findIndex(option => option.id === selectedOption.id);
    if (index === -1) {
      updatedValue.push(selectedOption);
    } else {
      updatedValue.splice(index, 1);
    }
    handleChange(updatedValue, fieldId);
  }

  const isRequired = validations.some(v => v.type === 'required');

  switch (fieldType) {
    case 'checkbox':
      return <CheckboxContainer field={field} handleChange={handleChange} value={value} error={error} optional={isRequired} />;
    case 'checkboxRight':
      return <CheckboxRight fieldId={fieldId} options={data} handleCheckboxValue={handleCheckboxValue} value={value} error={error} optional={isRequired} />;
    case 'checkboxList':
      return <CheckboxList options={data} fieldId={fieldId} handleCheckboxValue={handleCheckboxValue} label={label} info={info} value={value} error={error} />;
    default:
      return null;
  }
}

export default memo(Checkbox);

function CheckboxContainer({ field, handleChange, value, error, optional }) {
  const { label, fieldId, attributes = {} } = field;
  const isChecked = value === 1;
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <Pressable style={styles.checkboxContainer}
        onPress={() => !attributes.disabled && handleChange(isChecked ? 0 : 1, fieldId)}
      >
        {
          isChecked
            ? <MaterialIcons name="check-box" size={20} color={styles.checkedIconColor} />
            : <MaterialIcons name="check-box-outline-blank" size={20} color={styles.uncheckedIconColor} />
        }
        <Text style={styles.checkText}>{label}</Text>
        {!optional && <OptionalTag />}
      </Pressable>
      {error && <View style={styles.errorTxt}><ErrorMsg msg={error} /></View>}
    </View>
  );
}

function CheckboxRight({ fieldId, handleCheckboxValue, options, value, error, optional }) {
  const styles = useMemo(() => createStyles(), []);

  if (!options.length) return null;

  return (
    <View>
      <ScrollView>
        {options.map(option => {
          const isChecked = value?.some(item => item.id === option.id);
          return (
            <Pressable
              key={option.id}
              onPress={() => handleCheckboxValue(option)}
              style={styles.checkboxRow}
            >
              {
                isChecked
                  ? <MaterialIcons name="check-box" size={20} color={styles.checkedIconColor} />
                  : <MaterialIcons name="check-box-outline-blank" size={20} color={styles.uncheckedIconColor} />
              }
              <Text style={styles.checkText}>{option.name}</Text>
              {option.info && <Tooltip info={option.info} />}
            </Pressable>
          );
        })}
      </ScrollView>
      {error && <ErrorMsg msg={error} />}
    </View>
  );
}

function CheckboxList({ options, fieldId, handleCheckboxValue, label, info, value, error }) {
  const styles = useMemo(() => createStyles(), []);

  if (!options.length) return null;

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      {options.map(option => {
        const isChecked = value?.some(item => item.id === option.id);
        return (
          <Pressable
            key={option.id}
            onPress={() => handleCheckboxValue(option)}
            style={styles.checkboxRow}
          >
            {
              isChecked
                ? <MaterialIcons name="check-box" size={20} color={styles.checkedIconColor} />
                : <MaterialIcons name="check-box-outline-blank" size={20} color={styles.uncheckedIconColor} />
            }
            <Text style={styles.checkText}>{option.name}</Text>
            {info && <Tooltip info={info} />}
          </Pressable>
        );
      })}
      {error && <ErrorMsg msg={error} />}
    </View>
  );
}
