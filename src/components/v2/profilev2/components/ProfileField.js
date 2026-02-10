import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import Input from '../../../../form/Input';
import GenderSelect from '../../../../form/GenderSelect';
import Dropdown from '../../../../form/Dropdown';
import Toggle from '../../../../form/Toggle';
import DateView from '../../../../form/DateView';
import createStyles from '../style';
import getColors from '../../../../utilities/Color';

const ProfileField = props => {
  const {fieldType, onChange, error} = props;
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);

  let fieldComponent = null;

  switch (fieldType) {
    case 'input':
      fieldComponent = (
        <Input
          onChange={onChange}
          field={props}
          placeholderTextColor={Colors.PLACEHOLDER_DARK || '#999'}
          commonStyle={{
            mainContainer: style.inputContainer,
            inputContainer: style.labelContainer,
            inputField: style.fieldContainer,
            labelText: style.labelText,
            inputStyle: style.inputStyle,
          }}
        />
      );
      break;

    case 'select':
      fieldComponent = (
        <GenderSelect
          onChange={onChange}
          field={props}
          commonStyle={{
            container: style.fieldContainer,
            label: style.labelText,
            optionsContainer: style.genderContainer,
            optionCard: style.optionCard,
            selectedCard: style.selectedCard,
            optionText: style.optionText,
            selectedText: style.selectedText,
          }}
        />
      );
      break;

    case 'dropdown':
      fieldComponent = (
        <Dropdown
          onChange={onChange}
          field={props}
          commonStyle={{
            container: style.fieldContainer,
            label: style.labelText,
            dropdown: style.inputContainer,
          }}
        />
      );
      break;

    case 'toggle':
      fieldComponent = (
        <Toggle
          onChange={onChange}
          field={props}
          commonStyle={{
            container: style.fieldContainer,
            label: style.labelText,
          }}
        />
      );
      break;

    case 'date':
      fieldComponent = (
        <View style={style.fieldContainer}>
          <DateView
            onChange={onChange}
            field={props}
            placeholderTextColor={Colors.PLACEHOLDER_DARK || '#999'}
            commonStyle={{
              dobInputContainer: style.inputContainer,
              inputContainer: style.labelContainer,
              labelText: style.labelText,
              inputStyle: style.inputStyle,
            }}
          />
        </View>
      );
      break;

    default:
      return null;
  }

  return (
    <View>
      {fieldComponent}
      {error && <Text style={style.fieldErrorText}>{error}</Text>}
    </View>
  );
};

export default React.memo(ProfileField);
