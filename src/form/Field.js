import React, {useMemo} from 'react';
import {Text} from 'react-native';
import {isNil} from 'lodash';
import Input from './Input';
import Select from './Select';
import Dropdown from './Dropdown';
import GenderSelect from './GenderSelect';
import Toggle from './Toggle';
import createStyles from './style';
import DateView from './DateView';
import getColors from '../utilities/Color';

const Field = props => {
  const {
    fieldType,
    fieldId: id,
    onChange,
    error,
    attributes,
    dependencies,
    constraints,
  } = props;
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);

  const isValidConstraint = (constraints, dependencies) => {
    let equationVal = [];
    let replacedEquation = constraints.masterEquation;
    constraints.equations.map(({equation, keys, id}) => {
      let eqn, result;
      keys.forEach(key => {
        let {value} = dependencies?.find(
          dependency => dependency.id === key.key,
        );
        if (
          value &&
          Object.prototype.toString.call(value) === '[object Object]'
        ) {
          value = value?.id;
        }
        if (isNil(value) || value === '') {return (eqn = 'false');}
        eqn = equation.replaceAll(`'${key.key}'`, value);
      });
      result = {id: id, value: eval(eqn)};
      equationVal.push(result);
    });
    equationVal.forEach(function (obj) {
      replacedEquation = replacedEquation.replace(
        new RegExp(obj.id, 'g'),
        obj.value,
      );
    });

    return constraints.masterEquation ? eval(replacedEquation) : true;
  };
  let input = null;

  if (fieldType === 'input') {
    // Increase height for comment field
    const isCommentField = id === 'comment';
    const inputStyleWithHeight = isCommentField
      ? [style.inputStyle, { minHeight: 100, textAlignVertical: 'top' }]
      : style.inputStyle;

    input = (
      <Input
        onChange={onChange}
        field={props}
        placeholderTextColor={Colors.PLACEHOLDER_DARK}
        commonStyle={{
          mainContainer: style.mainContainer,
          inputContainer: style.inputContainer,
          inputField: style.inputField,
          labelText: style.labelText,
          inputStyle: inputStyleWithHeight,
        }}
      />
    );
  }

  if (fieldType === 'select') {
    input = (
      <Select
        onChange={onChange}
        field={props}
        commonStyle={{
          viewStyle: style.genderContainer,
          optionCard: style.optionCard,
          selectedCard: style.selectedCard,
          iconImg: style.iconImg,
          optionText: style.optionText,
          selectedTextStyle: style.selectedText,
          detailsSection: style.detailsSection,
          selectText: style.selectText,
        }}
      />
    );
  }

  if (fieldType === 'dateView') {
    input = (
      <DateView
        onChange={onChange}
        field={props}
        placeholderTextColor={Colors.PLACEHOLDER_DARK}
        commonStyle={{
          dobInputContainer: style.dobInputContainer,
          inputContainer: style.inputContainer,
          inputField: style.inputField,
          labelText: style.labelText,
          inputStyle: style.inputStyle,
          placeholderTextColor: style.placeholderTextColor,
        }}
      />
    );
  }

  if (fieldType === 'dropdown') {
    input = (
      <Dropdown
        onChange={onChange}
        field={props}
        commonStyle={{
          container: style.dropdownContainer,
          label: style.labelText,
        }}
      />
    );
  }

  if (fieldType === 'genderSelect') {
    input = (
      <GenderSelect
        onChange={onChange}
        field={props}
        commonStyle={{
          container: style.genderSelectContainer,
          label: style.labelText,
        }}
      />
    );
  }

  if (fieldType === 'toggle') {
    input = (
      <Toggle
        onChange={onChange}
        field={props}
        commonStyle={{
          container: style.toggleContainer,
          label: style.labelText,
        }}
      />
    );
  }

  if (constraints && isValidConstraint(constraints, dependencies) === false)
    {return null;}
  return (
    <>
      {input}
      {error && <Text style={style.errorMsg}>{error}</Text>}
    </>
  );
};

export default React.memo(Field);
