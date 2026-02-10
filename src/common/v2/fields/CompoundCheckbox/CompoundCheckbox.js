import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ChildFields from './ChildFields';
import createStyles from './style'; 
import Icon from 'react-native-vector-icons/MaterialIcons'; 
import Strings from '../../../../utilities/Strings';

function CompoundCheckbox({ field, onChangeCompoundField, refUrl, FormFieldsComponent }) {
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
  const styles = useMemo(() => createStyles(), []);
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
    <View style={styles.counterWrapper}>
      <TouchableOpacity
        onPress={() => callCounter(compoundCounter - 1)}
        disabled={compoundCounter <= 1}
        style={styles.counterBtn}
      >
        <Text style={styles.counterBtnText}>−</Text>
      </TouchableOpacity>

      <View style={styles.counterValueBox}>
        <Text style={styles.counterValueText}>{compoundCounter}</Text>
      </View>

      <TouchableOpacity
        onPress={() => callCounter(compoundCounter + 1)}
        disabled={isDisabled}
        style={styles.counterBtn}
      >
        <Text style={styles.counterBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <View style={styles.container}>
      {isHeadingAvailable && (
        <View style={styles.headerRowTop}>
          <Text style={styles.headerText}>{Strings.GENDER}</Text>
          <Text style={styles.headerText}>{Strings.DOB}</Text>
        </View>
      )}

      <View style={styles.checkboxContainer}>
        <View style={styles.headerRow}>
          <View style={styles.checkboxRow}>
            <TouchableOpacity
              onPress={() => onCheckboxClick(isCompoundCheckboxSelected)}
              disabled={disabled}
              style={[
                styles.customCheckbox,
                isCompoundCheckboxSelected && styles.customCheckboxSelected,
              ]}
            >
              {isCompoundCheckboxSelected && (
                <Icon name="check" size={14} color="#fff" style={styles.checkmark} />
              )}
            </TouchableOpacity>
            <Text style={styles.label}>{label}</Text>
          </View>

          {isCompoundCheckboxSelected &&
            childFields?.length > 1 &&
            renderChildsCounter(disableAdditionCounter)}
        </View>

        {isCompoundCheckboxSelected &&
          compoundCounter > 0 &&
          childFields?.length > 0 && (
            <View style={styles.childFieldsContainer}>
              <ChildFields
                counter={compoundCounter}
                childFields={childFields}
                error={error}
                refUrl={refUrl}
                FormFieldsComponent={FormFieldsComponent}
                parentLabel={label}
                hasCounter={childFields?.length > 1}
              />
            </View>
          )}
      </View>
    </View>
  );
}

export default CompoundCheckbox;
