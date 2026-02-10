import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { COUNTRY_PRODUCT_IDS } from '../../../../lib/constant';
import { Button, Text, View } from 'react-native';
import createStyles from './style';``

function Title( { title, forms } ) {
  const { countryProductID, indianIp } = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);

  const uploadDocuments = [];
  const showDocuments = countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3
    && indianIp.isInternalIp;

  function getUploadFields() {
    if (!showDocuments && !forms.length) {return;}
    forms.forEach(( { rows } ) => {
      return rows.forEach(( { fields } ) => {
        return fields.forEach(field => {
          if (field.fieldType === 'upload') {
            uploadDocuments.push({
              label: field.label,
              value: field.attributes.doctype,
              id: field.fieldId,
              docLimit: field.attributes.docLimit,
            });
          }
        });
      });
    });
  }

  getUploadFields();

  return (
    <>
      <View>
          <View style={styles.labelContainer}>
            <Text style={styles.labelText}>{title.toString() + ' '}</Text>
          </View>
      </View>
    </>

  );
}

export default Title;
