import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { format } from 'date-fns';
import useOcr from '../../../../hooks/ocr.hook';
import DevHelper from '../../../../../../../../utilities/DevHelper';
import getStyles from './style';

const ViewOcrData = ({ processedOcrData, viewFile, close, sectionId, fieldId }) => {
  const { prefillTheField } = useOcr();
  const styles = useMemo(() => {
    const baseStyles = getStyles();
    // Force style update in development
    if (DevHelper.isDevelopment()) {
      DevHelper.logStyleChange('ViewOcrData', baseStyles);
    }
    return baseStyles;
  }, []);

  function addFileNameTOData(data) {
    return {
      ...data,
      customerData: {
        ...data.customerData,
        fileInfo: {
          label: fieldId,
          value: [
            {
              fileName: data.fileName,
              url: data.documentId,
            },
          ],
        },
      },
    };
  }

  if (!processedOcrData.length) {
    return (
      <View style={styles.noDataContainer}>
        <Text style={styles.noDataText}>No data found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.dataWrapper}>
      {processedOcrData.map((data, index) => {
        const modifiedData = addFileNameTOData(data);
        return (
          <View key={index} style={styles.itemContainer}>
            <View style={styles.dataHeader}>
              <Text style={styles.headerText}>{data.subType}</Text>
              <View style={styles.buttonGroup}>
                <TouchableOpacity onPress={() => viewFile(data.documentId)}>
                  <Text style={styles.actionButton}>View</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    prefillTheField(modifiedData, sectionId);
                    close();
                  }}
                >
                  <Text style={styles.actionButton}>Apply</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.detailSection}>
              {Object.entries(data.customerData).map(([key, { label, value }]) => {
                if (!value) {return null;}
                return (
                  <View key={key} style={styles.dataRow}>
                    <Text style={styles.dataLabel}>{label}:</Text>
                    <Text style={styles.dataValue}>
                      {typeof value === 'object' ? value.name : value}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Received on: {format(new Date(data.receivedOn), 'dd/MM/yyyy hh:mm a')}
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

export default ViewOcrData;
