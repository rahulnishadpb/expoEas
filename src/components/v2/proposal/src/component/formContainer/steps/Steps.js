import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import createStyles from './style';

function Steps({ stepData, handleStepChange }) {
  const styles = useMemo(() => createStyles(), []);

  const handleClick = (enquiryId, stepId, id) => {
    const activeTabId = stepData.find((item) => item.isCurrent)?.id;
    if (activeTabId > id) {
      handleStepChange(enquiryId, stepId);
    } else {
      handleStepChange(enquiryId, stepId, { runValidation: true });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.stepsRow}>
        {stepData.map((step, index) => {
          const {
            stepId,
            enquiryId,
            isCurrent,
            formName,
            isEditable,
            id,
            error,
          } = step;

          const isComplete = isEditable && !isCurrent;
          const isDisabled = !isCurrent && !isEditable;

          return (
            <View key={`${stepId}-${enquiryId}`} style={styles.stepWrapper}>
              {/* Connector Line - only show if not the last step */}
              {index < stepData.length - 1 && (
                <View 
                  style={[
                    styles.connectorLine,
                    isComplete && styles.connectorLineComplete
                  ]} 
                />
              )}

              <TouchableOpacity
                style={styles.step}
                onPress={() => handleClick(enquiryId, stepId, id)}
                disabled={isDisabled}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.circle,
                    error && styles.circleError,
                    isCurrent && styles.circleCurrent,
                    isComplete && styles.circleComplete,
                    isDisabled && styles.circleDisabled,
                  ]}
                >
                  {isComplete ? (
                    <Icon name="check" size={16} color={styles.checkIconColor} />
                  ) : (
                    <Text 
                      style={[
                        styles.circleText,
                        (isCurrent || isComplete || error) && styles.circleTextActive
                      ]}
                    >
                      {id + 1}
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.label,
                    isCurrent && styles.labelCurrent,
                    isComplete && styles.labelComplete,
                    error && styles.labelError,
                    isDisabled && styles.labelDisabled,
                  ]}
                >
                  {formName}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default Steps;