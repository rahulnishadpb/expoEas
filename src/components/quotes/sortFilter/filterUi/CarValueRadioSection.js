import React, { useState } from "react";
import { View } from "react-native";
import { cloneDeep } from "lodash";
import { useSelector } from "react-redux";

import RadioInput from "./RadioInput";
import RadioDropDown from "./RadioDropDown";
import ValidationUtils from "../../../../utilities/ValidationUtils";
import styles from "./CarValueRadioSectionStyle.js";
import { IDV_OPTIONS } from "../../../../utilities/Constants.js";

const CarValueRadioSection = ({
  filter,
  updateFilters,
  onChange,
  currentValue,
  IdvError,
  IdvErrorMsg,
  setIdvError,
  setIdvErrorMsg,
  maxLength
}) => {
  const [selectedOption, setSelectedOption] = useState();

  const { filtersData } = useSelector((state) => state.filterpopupReducer);

  let idvData = filtersData.find((item) => item.filterSortMasterId == 5);

  const handleChange = (value, eventName) => {
    const filters = cloneDeep(filter);
    const optionValue = typeof value === 'string' ? value : value?.toString() || '';
    
    if (optionValue.includes("Recommended Car Value")) {
      setIdvError(false);
      setIdvErrorMsg("");
      const index = filters.findIndex((v) => v.filterSortMasterId === 5);
      const filterValue = ((ValidationUtils.checkValueExists(idvData?.values?.recommendedIdv?.id) 
        ? idvData?.values?.recommendedIdv.id 
        : idvData?.values?.recommendedIdv))?.toString();
      if (index !== -1) {
        filters[index].values[0] = filterValue;
      }
      onChange(filterValue, eventName);
      updateFilters({
        filter: filters,
      });
      return;
    }
    
    if (value === "IDV?" && selectedOption !== value) {
      setSelectedOption(value);
      return;
    }
    
    setSelectedOption(optionValue);
  };

  return (
    <View style={styles.container}>
      {IDV_OPTIONS?.map((option, index) => {
        if (option?.id != 3) {
          return (
            <RadioInput
              key={option?.id || index}
              option={option}
              index={index}
              filter={filter}
              idvValue={idvData?.values}
              updateFilters={updateFilters}
              onChange={onChange}
              setSelectedOption={setSelectedOption}
              selectedOption={selectedOption}
              handleChange={handleChange}
              currentValue={currentValue}
              IdvError={IdvError}
              IdvErrorMsg={IdvErrorMsg}
              maxLength={maxLength}
            />
          );
        } else {
          return (
            <RadioDropDown
              key={option?.id || index}
              option={option}
              index={index}
              filter={filter}
              idvValue={idvData?.values}
              updateFilters={updateFilters}
              onChange={onChange}
              setSelectedOption={setSelectedOption}
              selectedOption={selectedOption}
              handleChange={handleChange}
              currentValue={currentValue}
              IdvError={IdvError}
              IdvErrorMsg={IdvErrorMsg}
            />
          );
        }
      })}
    </View>
  );
};

export default CarValueRadioSection;
