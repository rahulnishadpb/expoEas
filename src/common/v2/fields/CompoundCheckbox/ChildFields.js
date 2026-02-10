import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import getColors from '../../../../utilities/Color';

function ChildFields(props) {
  const {counter, childFields, error, FormFieldsComponent, parentLabel} = props;
  const Colors = getColors();

  return <>{childFields?.length && counter > 0 ? renderFieldItems() : null}</>;

  function renderFieldItems() {
    let slicedChild = childFields?.slice(0, counter);
    // Show sub-heading for Son/Daughter types (when hasCounter is true, meaning quantity selector exists)
    const needsSubHeading = parentLabel && props.hasCounter;
    
    return slicedChild?.map((childFieldObj, childFieldIndex) => {
      const subHeading = needsSubHeading ? `${parentLabel} ${childFieldIndex + 1}` : null;
      const hasGenderField = childFieldObj?.fields?.some(field => 
        field.fieldType === 'dropdown' || field.fieldType === 'selection' || 
        field.fieldId?.toLowerCase().includes('gender')
      );
      
      return (
        <View key={`${childFieldIndex}`} style={styles.fieldGroup}>
            <View style={[
            styles.inputRow,
            subHeading && styles.inputRowWithSubHeading,
            !hasGenderField && styles.inputRowSingleField
          ]}>
            {subHeading && (
              <Text style={styles.subHeading}>{subHeading}</Text>
            )}
            {childFieldObj?.fields?.map((field, index) => (
              <View
                key={`${field.fieldId}_${childFieldIndex}_${index}`}
                style={[
                  styles.fieldWrapper,
                  !hasGenderField && styles.fieldWrapperFullWidth
                ]}>
                <View style={styles.fieldComponentWrapper}>
                  <FormFieldsComponent field={field} refUrl={props.refUrl} />
                </View>
              </View>
            ))}
          </View>
        </View>
      );
    });
  }
}
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    fieldGroup: {
      // marginBottom: 16,
      paddingVertical: 12,
      alignItems: 'center',
    },
    subHeading: {
      fontSize: 12,
      fontWeight: '500',
      color: Colors.V2_Text,
      marginRight: 8,
      minWidth: 80,
      textAlign: 'left',
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: 8,
      marginLeft: 28,
    },
    inputRowWithSubHeading: {
      marginLeft: 28,
    },
    inputRowSingleField: {
      marginLeft: 28,
    },
    fieldWrapper: {
      flex: 1,
    },
    fieldWrapperFullWidth: {
      flex: 1,
      maxWidth: '100%',
    },
    fieldComponentWrapper: {
      marginTop: -6,
      marginBottom: -30,
    },
  });
};

const styles = createStyles();
export default ChildFields;
