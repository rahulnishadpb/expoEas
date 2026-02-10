import React, {useState} from 'react'
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import { TWENTY_FOUR_HOURS } from '../../../../../../lib/constant';
import { getRequest } from '../../../../../../services/common.service';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import Tooltip from '../../../../../tooltip/Tooltip';
import iconPlus from '../../../../../../assets/png/icon-plus.png'
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';


function MultiSelectDropdown( { field, handleChange, value, error } ) {
  const { label, fieldId, fetchOptions, fetch, info, validations } = field

  const enquiries = useSelector(state => state.enquiry.enquiryData[0] ?? {});

  const [selected, setSelected] = useState([]);

  let url = getFetchUrl();
  const { data = [], isLoading } = useQuery({
      queryKey: [url],
      queryFn: () => getRequest(url),
      staleTime: TWENTY_FOUR_HOURS
    }
  );
  const options = !isLoading ? data : []

  function getFetchUrl() {
    let url = fetchOptions.url;

    if (!!fetch && url) {

      if (!!fetchOptions.param.length && enquiries) {

        for (const key of fetchOptions.param) {

          if (typeof enquiries[key] !== 'object') {
            url = url.replace(`:${key}`, enquiries[key])

          } else {
            url = url.replace(`:${key}`, enquiries[key].id)

          }
        }
      }
    }
    return url;
  }

  const Input = props => {
    return (
      <View>
        <components.Input {...props} />
        <TouchableOpacity type="button">
          <Image src={iconPlus} alt='plus-icon'/>
        </TouchableOpacity>
      </View>
    );

  };


  function onSelect( selectedOption ) {
    let updatedValue;

    if (!selectedOption.length) {
      updatedValue = [];
      handleChange(updatedValue, fieldId);
    } else {
      const isSelected =
        value
        && Array.isArray(value)
        && value
          .some(val => selectedOption
            .map(opt => opt.id)
            .includes(val.id));

      if (!isSelected) {
        updatedValue = value?.length ? [...value, selectedOption] : selectedOption;
      } else {
        updatedValue = selectedOption
          .filter(( opt ) => value
            .map(val => val.id) !== opt.id);
      }

      handleChange(updatedValue, fieldId);
    }

  }

  let isRequired = validations?.filter(( v ) => v.type === 'required')?.length;


  return (
    <View>
       <View style={{flexDirection: 'row'}}>
        <Text>{label}</Text>
          {
            !isRequired && <OptionalTag/>
          }
                  {
            info &&
            <Tooltip info={info}/>
          }
       </View>
      <View style={styles.container}>
        <MultiSelect
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={options}
          labelField={"name"}
          valueField={"name"}
          placeholder={label}
          searchPlaceholder="Search..."
          value={value ? value : []}
          onChange={item => {
            onSelect(item)
          }}
          selectedStyle={styles.selectedStyle}
        />
    </View>
      <View htmlFor={fieldId}>
        
      </View>
      {
        !!error && <ErrorMsg msg={error}/>
      }
    </View>
  );
}

export default MultiSelectDropdown;



































































































// import React, { useState } from 'react';
// import { StyleSheet, View } from 'react-native';
// import { MultiSelect } from 'react-native-element-dropdown';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// const data = [
//   { label: 'Item 1', value: '1' },
//   { label: 'Item 2', value: '2' },
//   { label: 'Item 3', value: '3' },
//   { label: 'Item 4', value: '4' },
//   { label: 'Item 5', value: '5' },
//   { label: 'Item 6', value: '6' },
//   { label: 'Item 7', value: '7' },
//   { label: 'Item 8', value: '8' },
// ];

// const MultiSelectDropdown = () => {
//   const [selected, setSelected] = useState([]);

//   return (
//     <View style={styles.container}>
//       <MultiSelect
//         style={styles.dropdown}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         iconStyle={styles.iconStyle}
//         data={data}
//         labelField="label"
//         valueField="value"
//         placeholder="select Item"
//         searchPlaceholder="Search..."
//         value={selected}
//         onChange={item => {
//           setSelected(item);
//         }}
//         selectedStyle={styles.selectedStyle}
//       />
//     </View>
//   );
// };

// export default MultiSelectDropdown;

const styles = StyleSheet.create({
  container: {
    marginTop: 10
  },

  dropdown: {
    height: 50,
    backgroundColor: 'transparent',
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius:12,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});