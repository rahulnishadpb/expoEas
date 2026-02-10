import React, { useState, useCallback } from "react";
import { View, Text, Modal, TouchableOpacity, FlatList } from "react-native";
import styles from './SubTpaGroupsStyle';

const SubTpaGroups = (props) => {
  const [selectedSubTpa, setSelectedTpa] = useState(props.selectedId);

  const closePopup = useCallback(() => {
    if (props.closePopup) {
      props.closePopup();
    }
  }, [props.closePopup]);

  const onSubmit = useCallback((subTpaId) => {
    let selectedTpa = props.subTpaGroups?.find(
      (filter) => filter.subTpaId == subTpaId
    );
    if (props.applyLocalFilter && selectedTpa) {
      props.applyLocalFilter({
        planId: selectedTpa.planId,
        subTpaId: selectedTpa.subTpaId,
      });
    }
  }, [props.applyLocalFilter, props.subTpaGroups]);

  const onChange = useCallback((subTpaId) => {
    setSelectedTpa(subTpaId);
    onSubmit(subTpaId);
  }, [onSubmit]);

  const renderRadioItem = ({ item }) => {
    const isSelected = item.subTpaId == selectedSubTpa;
    
    return (
      <TouchableOpacity
        style={styles.radioItem}
        onPress={() => onChange(item.subTpaId)}
        activeOpacity={0.7}
      >
        <View style={styles.radioButton}>
          {isSelected && <View style={styles.radioButtonInner} />}
        </View>
        <Text style={styles.radioLabel}>{item.subTpaName}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={true}
      transparent={true}
      animationType="fade"
      onRequestClose={closePopup}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={closePopup}
      >
        <TouchableOpacity
          style={styles.container}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Network</Text>
            <TouchableOpacity style={styles.closeButton} onPress={closePopup}>
              <Text style={styles.closeIcon}>×</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={props.subTpaGroups}
            renderItem={renderRadioItem}
            keyExtractor={(item) => item.subTpaId.toString()}
            contentContainerStyle={styles.listContainer}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

export default SubTpaGroups;
