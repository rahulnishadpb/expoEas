import createStyles from './style';
import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useState, useMemo} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import {fetchOptions} from '../../quetionContainer/api/quetionApiCall';
import Loader from '../../../../common/v2/loader/Loader';

const CheckboxList = ({field, title, onSelection, value = [], ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState(new Set());
  const [selectedIds, setSelectedIds] = useState(new Set());
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      fetchOptionHandler();
      setSelectedValues(new Set(value.map(item => item.id || item)));
    }
  }, [isFocused, value.length]);

  const fetchOptionHandler = async () => {
    setIsLoading(true);
    try {
      const response = await fetchOptions(
        field.fetchOptions || {},
        props.refUrl,
      );
      const formattedOptions = response.map(item => ({
        ...item,
        name: item[field.fetchOptions?.valueKey],
        id: item[field.fetchOptions?.idKey],
      }));
      setOptions(formattedOptions);
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleCheckbox = option => {
    const newValues = new Set(selectedValues);
    const newValuesByIds = new Set(selectedIds);
    if (newValues.has(option.diseaseId)) {
      newValues.delete(option.diseaseId);
    } else {
      newValues.add(option.diseaseId);
    }
    if (newValuesByIds.has(option.id)) {
      newValuesByIds.delete(option.id);
    } else {
      newValuesByIds.add(option.id);
    }
    setSelectedIds(newValuesByIds);
    setSelectedValues(newValues);
  };

  const handleProceed = () => {
    let selectedIdsMapToObject = {};
    selectedIds.forEach(selectedId => {
      selectedIdsMapToObject[selectedId] = 1;
    });
    console.log({diseases: [...selectedValues], ...selectedIdsMapToObject});
    onSelection([...selectedValues], selectedIdsMapToObject);
  };

  const renderItem = ({item}) => {
    const isSelected = selectedValues.has(item.diseaseId);
    return (
      <TouchableOpacity
        onPress={() => toggleCheckbox(item)}
        style={style.optionContainer}>
        <View
          style={isSelected ? style.checkboxChecked : style.checkboxUnchecked}>
          {isSelected && <Text style={style.checkmark}>✓</Text>}
        </View>

        <Text style={style.text11}>{item.name}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View>
      <Text style={style.subTitle}>{title}</Text>
      {isLoading ? (
        <Loader />
      ) : (
        <FlatList
          data={options}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      )}
      {selectedValues.size > 0 && (
        <TouchableOpacity onPress={handleProceed} style={style.button}>
          <Text style={style.buttonText}>Proceed</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CheckboxList;
