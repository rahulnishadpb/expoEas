import React from 'react';
import { View, Text, TouchableOpacity, Switch} from 'react-native';
import ChildFields from './ChildFields';

function CompoundCheckbox({ field, onChangeCompoundField, mainField, refUrl }) {
  const {
    label,
    value,
    fieldId,
    error,
    attributes: { disabled, isHeadingAvailable },
    childFields,
    isCompoundCheckboxSelected,
    compoundCounter,
    disableAdditionCounter,
  } = field;

  const onCheckboxClick = val => {
    let checkboxVal = !val;
    onChangeCompoundField(checkboxVal, field.fieldId, 'checkbox');
  };

  const callCounter = counterValue => {
    if (counterValue === 0) {
      onCheckboxClick(true);
    } else {
      let cVal =
        counterValue <= 0 || counterValue > childFields?.length
          ? compoundCounter
          : counterValue;
      onChangeCompoundField(cVal, field.fieldId, 'counter');
    }
  };

  const renderChildsCounter = (isDisabled = false) => (
    <View >
      <TouchableOpacity
        onPress={() => callCounter(compoundCounter - 1)}
        disabled={compoundCounter <= 1}
       >
        <Text>-</Text>
      </TouchableOpacity>

      <Text>{compoundCounter}</Text>

      <TouchableOpacity
        onPress={() => callCounter(compoundCounter + 1)}
        disabled={isDisabled}
       >
        <Text>+</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View >
      {isHeadingAvailable && (
        <View>
          <Text>Gender</Text>
          <Text>Date Of Birth</Text>
        </View>
      )}

      <View>
        <TouchableOpacity
          onPress={() => onCheckboxClick(isCompoundCheckboxSelected)}
          disabled={disabled}
      >
          <View >
            {isCompoundCheckboxSelected && <Text>✓</Text>}
          </View>
          <Text>{label}</Text>
        </TouchableOpacity>

        {isCompoundCheckboxSelected &&
          compoundCounter > 0 &&
          childFields?.length > 1 &&
          renderChildsCounter(disableAdditionCounter)}

        {isCompoundCheckboxSelected &&
          compoundCounter > 0 &&
          childFields?.length > 0 && (
            <View>
              <ChildFields
                counter={compoundCounter}
                childFields={childFields}
                error={error}
                refUrl={refUrl}
              />
            </View>
          )}
      </View>
    </View>
  );
}

export default CompoundCheckbox;

