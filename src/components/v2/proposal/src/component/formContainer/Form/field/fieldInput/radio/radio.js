import React, { memo, useEffect, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';

import { getRequest, getPepStatus } from '../../../../../../services/common.service';
import { COUNTRY_PRODUCT_IDS, TWENTY_FOUR_HOURS } from '../../../../../../lib/constant';
import { strings as Strings } from '../../../../../../lib/string';
import { fieldTypeHandlers } from '../../../../../../helper/form.helper';

import OptionalTag from '../../../../../optionalTag/OptionalTag';
import Tooltip from '../../../../../tooltip/Tooltip';
import Note from '../../../../../note/note';
import createStyles from './style';

const Radio = ({ field, value, handleChange, error, oldValue }) => {
  const {
    label,
    fieldId,
    fetch,
    attributes: { disabled },
    info,
    fetchOptions,
    validations,
    defaultValue,
    fieldDataType,
  } = field;
  const enquiries = useSelector(state => state.enquiry.enquiryData[0] ?? {});
  const style = useMemo(() => createStyles(), []);
  
  const [radioFieldId, setRadioFieldId] = useState();
  const [isPepDisable, setIsPepDisable] = useState(null);

  useEffect(() => {
    if (fieldId === 'isPepUser') {
      getPepStatus()
        .then(({ data }) => {
          if (!isNaN(data?.isPep)) {
            const radioVal = data?.isPep === 1
              ? radioVal = 1
              : radioVal = 0;
            handleChange(radioVal, fieldId);
            setIsPepDisable(!!data?.isBookedPep);
          }
        })
        .catch(err => console.log('PEP Status Error:', err));
    }

    if (disabled && defaultValue) {
      const defaultVal = fieldTypeHandlers[fieldDataType]?.(defaultValue) ?? defaultValue;
      handleChange(defaultVal, fieldId);
    }
  }, []);

  const getUrl = () => {
    let url = fetchOptions?.url;
    if (fetch && url && field.fetchOptions.param.length) {
      field.fetchOptions.param.forEach(key => {
        const value = enquiries[key];
        url = url.replace(`:${key}`, typeof value === 'object' ? value?.id : value);
      });
    }
    return url;
  };

  const url = getUrl();

  const { data = [] } = useQuery({
    queryKey: [url],
    queryFn: () => getRequest(url),
    staleTime: TWENTY_FOUR_HOURS,
  });

  const isSelected = (currentValue, option) => {
    if (currentValue == null) {return false;}
    return typeof currentValue === 'object'
      ? currentValue.name === option.name
      : currentValue === option.id;
  };

  const radioChangeHandler = (optionInputId, option, fieldId) => {
    if (radioFieldId !== optionInputId) {
      setRadioFieldId(optionInputId);
      handleChange(option, fieldId);
    }
  };

  const note =
    fieldId === 'isPepUser' && isPepDisable
      ? Strings.PEP_MSG
      : fieldId === 'hasExistingInsurance' &&
        (value?.id === 1 || value === 1) &&
        enquiries.countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1
        ? Strings.EXISTING_INSURANCE_MSG
        : null;

  const disable = fieldId === 'isPepUser' ? isPepDisable : disabled;
  const isRequired = validations?.some(v => v.type === 'required');
  
  return (
    <View style={style.container}>
      <View style={style.labelRow}>
        <Text style={style.textLbl}>{label.replace('\n', '')}{' '}
        {info && <View style={style.tooltipContainer}><Tooltip info={info} /></View>}{' '}
        {error && <Text style={style.errorAsterisk}> *</Text>}{' '}
        {!isRequired && <OptionalTag />}
        </Text>
      </View>

      <View style={style.radioGroup}>
        {data.map(option => {
          const optionInputId = `${option.id}-${fieldId}`;
          const selected = isSelected(value, option);

          return (
            <TouchableOpacity
              key={optionInputId}
              onPress={() => radioChangeHandler(optionInputId, option, fieldId)}
              disabled={disable}
              style={disable && style.disabledOpacity}
            >
              <View style={[style.radioWrapper, selected && style.radioSelected]}>
                <Text style={[style.textDefault, selected && style.textSelected]}>
                  {option.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {oldValue && (
        <TouchableOpacity
          onPress={() => handleChange(oldValue, fieldId)}
          style={style.lastValueRow}
        >
          <Text style={style.lastValueLabel}>Last value:</Text>
          <Text style={style.lastValueText}>{`${oldValue}`}</Text>
        </TouchableOpacity>
      )}

      {!!note && <Note message={note} />}
    </View>
  );
};

export default memo(Radio);

