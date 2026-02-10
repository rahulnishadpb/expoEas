import React, {useState, useMemo, useEffect} from 'react';
import {View, Text, TouchableOpacity, FlatList} from 'react-native';
import getColors from '../../../../../utilities/Color';
import {useDispatch, useSelector} from 'react-redux';
import createStyles from './style';
import {useIsFocused} from '@react-navigation/native';
import {fetchOptions} from '../../../quetionContainer/api/quetionApiCall';
import Loader from '../../../../../common/v2/loader/Loader';
import SelctionCardLandingPopup from '../../../quetionContainer/queTypes/selctionCard/SelctionCardLandingPopup';
import StorageUtils from '../../../../../utilities/StorageUtils';
import ValidationUtils from '../../../../../utilities/ValidationUtils';

const SelectableCards = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  from = null,
  disabled = false,
  onSelection = () => {},
  value,
  countryProductId,
  ...props
}) => {
  const Colors = getColors();
  const dispatch = useDispatch();
  const [state, setState] = useState({isChevronDown: true});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  // State to track selected option
  const [selectedId, setSelectedId] = useState(null);
  const styles = useMemo(() => createStyles(), []);
  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused && (value === null || value === undefined)) {
      const {defaultValue, validations} = field;

      if (defaultValue?.id || defaultValue) {
        onSelection(defaultValue?.id || defaultValue);
        setSelectedId(defaultValue?.id);
      }
    }
  }, [isFocused]);
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  // Dummy Option (Replace this with API Option in the future)
  const [Option, setOption] = useState(null);

  useEffect(() => {
    isFocused && dependFetchOptionHandler();
  }, [isFocused]);
  useEffect(() => {
    value != null && setSelectedId(value);
  }, [value, title]);

  // Function to handle selection
  const handleSelect = id => {
    setSelectedId(id);
    onSelection(id);
  };

  const dependFetchOptionHandler = async (retry = 1) => {
    try {
      setIsLoading(true);
      setIsError(false);

      if (!field.fetch) {
        if (field.fetchOptions.isKeyValueAreInUse) {
          setOption(
            field.values?.map(item => ({
              ...item,
              name: item[field.fetchOptions.valueKey],
              id: item[field.fetchOptions.idKey],
            })) || [],
          );
        } else if (!('isKeyValueAreInUse' in field.fetchOptions)) {
          setOption(field.values || []);
        }
        return;
      }

      let fetchOption = {...field.fetchOptions};

      // Function to replace URL placeholders with corresponding state values
      const replaceUrlParams = (url, params) => {
        params.forEach(param => {
          const value =
            param === 'dateOfBirth'
              ? ValidationUtils.checkValueExists(states[param]?.id)
                ? formatDateInYYYYMMDD(states[param].id)
                : states[param] && states[param] !== 'NA'
                ? formatDateInYYYYMMDD(states[param])
                : states[param] === 'NA'
                ? ''
                : `:${param}`
              : ValidationUtils.checkValueExists(states[param]?.id)
              ? states[param].id
              : states[param] && states[param] !== 'NA'
              ? states[param]
              : states[param] === 'NA'
              ? ''
              : `:${param}`;
          url = url.replace(`:${param}`, value);
        });
        return url;
      };

      let dependsOn = fetchOption.url.split('/:').slice(1);
      fetchOption.url = replaceUrlParams(
        fetchOption.url,
        field.dependsOn?.length ? field.dependsOn : dependsOn,
      );

      let cachedOption = StorageUtils.getDataFromStorage(fetchOption.url);

      if (cachedOption) {
        console.log('Using cached Option:', cachedOption);
        if (fetchOption.isKeyValueAreInUse) {
          cachedOption = cachedOption.map(item => ({
            ...item,
            name: item[fetchOption.valueKey],
            id: item[fetchOption.idKey],
          }));
        }
        setOption(cachedOption);
      } else {
        const res = await fetchOptions(fetchOption, props.refUrl).catch(err => {
          console.log('Fetch Error:', err);
          if (retry < 2) dependFetchOptionHandler(retry + 1);
          return null;
        });

        if (res) {
          let processedOption = fetchOption.isKeyValueAreInUse
            ? res.map(item => ({
                ...item,
                name: item[fetchOption.valueKey],
                id: item[fetchOption.idKey],
              }))
            : res;

          setOption(processedOption);
          StorageUtils.saveDataToStorage(
            fetchOption.url,
            processedOption,
            60 * 24,
          );
          if (
            retry <= 2 &&
            (!processedOption || processedOption.length === 0)
          ) {
            dependFetchOptionHandler(retry + 1);
          }
          console.log('HITTIU', processedOption);
        }
      }
    } catch (err) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Render each card
  const renderItem = ({item}) => {
    const isSelected = item.id === selectedId;
    // console.log(item.id, selectedId);
    switch (+countryProductId) {
      case 4:
        return (
          <TouchableOpacity
            onPress={() => handleSelect(item.id)}
            style={[
              isSelected ? styles.filter1Container : styles.filterContainer,
            ]}>
            <Text style={isSelected ? styles.filter1Text : styles.filterText}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      case 5:
        return (
          <TouchableOpacity
            onPress={() => handleSelect(item.id)}
            style={{width: '40%', margin: 5}}
            key={item.id}>
            <SelctionCardLandingPopup
              isActive={isSelected}
              textCenter={true}
              isError={isError}
              iconUrl={item.activeImg}
              text={item.name}
            />
          </TouchableOpacity>
        );

      default:
        return (
          <TouchableOpacity
            style={[styles.card, isSelected && styles.selectedCard]}
            onPress={() => handleSelect(item.id)}>
            <Text style={[styles.cardText, isSelected && styles.selectedText]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
    }
  };

  // console.log(Option, 'Option');
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{title}</Text>

      {countryProductId == 4 ? (
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal
          data={Option}
          keyExtractor={item => item.id}
          renderItem={({item}) => renderItem({item})}
          ListFooterComponent={
            isLoading ? <Loader isLoader={isLoading} /> : null
          }
        />
      ) : (
        <FlatList
          numColumns={+countryProductId === 5 ? 2 : 1}
          contentContainerStyle={
            +countryProductId === 5 ? {justifyContent: 'space-between'} : {}
          }
          data={Option}
          keyExtractor={item => item.id}
          renderItem={({item}) => renderItem({item})}
          ListFooterComponent={
            isLoading ? <Loader isLoader={isLoading} /> : null
          }
        />
      )}
    </View>
  );
};

export default SelectableCards;
