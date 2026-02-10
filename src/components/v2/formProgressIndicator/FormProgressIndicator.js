import {View} from 'react-native';
import React, {useMemo, useState} from 'react';
import RippleEffect from '../../../common/v2/rippleEffect/RippleEffect';
import {healthProgressArray} from './ProgressData';
import {useEffect} from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';
const FormProgressIndicator = ({stepData, currentField, fields}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [healthProgress, setHealthProgress] = useState([
    ...healthProgressArray,
  ]);
  useEffect(() => {
    stepData && updatedProgressIndicator();
  }, [stepData]);

  const [activeId, setActiveId] = useState(null);

  const updatedProgressIndicator = () => {
    const removeMemberDetails =
      (stepData?.healthCategory?.id === 1 &&
        stepData?.healthSubCategory?.id === 1) ||
      stepData?.healthCategory?.id === 4;

    let healthProgressArray = [...healthProgress];
    console.log(currentField, 'currentField');
    healthProgressArray = removeMemberDetails
      ? healthProgressArray.filter(item => item.name !== 'Member Details')
      : healthProgressArray;
    if (
      stepData?.healthSubCategory?.id === 2 ||
      stepData?.healthCategory?.id === 3
    ) {
      healthProgressArray = healthProgress.filter(
        item => item.name !== 'Demographic Details',
      );
    }
    setActiveId(healthProgressChecker());
    setHealthProgress(healthProgressArray);
  };
  const healthProgressChecker = () => {
    let stepId = 1;
    if (fields?.find(field => field.fieldId === 'mobileNumber')) {
      stepId = 1;
    }

    if (
      [
        'isExistingHealthPolicy',
        'previousInsurer',
        'newPolicyStartDate',
      ].includes(currentField?.fieldId)
    ) {
      stepId = 2;
    }

    if (['homeCountry', 'city', 'income'].includes(currentField?.fieldId)) {
      stepId = 3;
    }

    if (
      ['field1'].includes(currentField?.fieldId) ||
      ['gender', 'maritalStatus', 'dateOfBirth'].includes(currentField?.fieldId)
    ) {
      stepId = 4;
    }

    if (
      fields?.find(field => field.fieldId === 'field1')?.fieldType ==
      'compoundCheckbox'
    ) {
      stepId = 5;
    }
    return stepId;
  };
  console.log(activeId, 'activeId');
  return (
    <View>
      <View style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
        {healthProgress.map((item, i, array) => {
          console.log(i > activeId - 1);
          return (
            <View>
              <RippleEffect
                isFilled={activeId > item.id}
                isDisabled={i > activeId - 1}
                text={item.id}
              />

              {array.length - 1 > i && (
                <View
                  style={[
                    style.rippleBar,
                    activeId > item.id && {borderColor: Colors.GREEN},
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default FormProgressIndicator;
