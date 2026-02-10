import React from 'react';
import DropDownItem from './DropDownItem';
import AppStartEmitter, {
  APP_RESTART,
} from '../../config/events/AppStartEmitter';
import Validations from '../../utilities/Validations';
import FormPrefillUtils from '../../utilities/FormPrefillUtils';
import ValidationUtils from '../../utilities/ValidationUtils';
/**
 * ModalDropDown
 */
class ModalDropDown extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      fetch: props.isFetch,
      options: props.options,
      selectedOption: new Map(),
      url: '',
      isAppRestarting: false,
    };
  }

  static getDerivedStateFromProps(props, state) {
    const {
      apiOptions,
      fetchOptions,
      isFetch,
      selectedValue,
      attributes,
      fieldDataType,
    } = props;
    let options = props.options || [];
    if (isFetch && fetchOptions && fetchOptions.responseFormat && apiOptions) {
      options = apiOptions[fetchOptions.responseFormat] || [];
    } else if (isFetch) {
      options = apiOptions || [];
    }
    if (selectedValue && ValidationUtils.checkValueExists(selectedValue.value)) {
      let id = null;
      if (Array.isArray(selectedValue.value) && fieldDataType == 'array') {
        id = selectedValue.value[0].id;
        if (fetchOptions && fetchOptions.idKey) {
          id = selectedValue.value[0][`${fetchOptions.idKey}`]
            ? selectedValue.value[0][`${fetchOptions.idKey}`].toString()
            : '';
        }
      } else {
        id = selectedValue.value.id;
        if (fetchOptions && fetchOptions.idKey) {
          id = selectedValue.value[fetchOptions.idKey];
        }
      }
      if (
        !ValidationUtils.checkValueExists(id) &&
        Object.prototype.toString.call(selectedValue.value) !==
          '[object Object]'
      ) {
        id = selectedValue.value;
      }
      let selectedOption = new Map(state.selectedOption);
      selectedOption = FormPrefillUtils.setSelection(
        selectedOption,
        attributes,
        selectedValue.value,
        id,
      );
      return {
        options: options,
        selectedOption: selectedOption,
      };
    }
    return {
      options: options,
      selectedOption: new Map(),
    };
  }

  componentDidMount() {
    AppStartEmitter.subscribeToAppRestart();
    AppStartEmitter.addListener(APP_RESTART, response => {
      if (response && response.restartApp && this.props.closeModal) {
        this.setState({
          isAppRestarting: response.restartApp,
        });
        this.props.closeModal();
      }
    });
    const {
      fieldId,
      fetchOptions,
      apiOptions,
      selectedValue,
      fieldDataType,
      validations,
      constraints,
      formData,
      attributes,
    } = this.props;
    if (selectedValue && ValidationUtils.checkValueExists(selectedValue.value)) {
      let id = null;
      if (Array.isArray(selectedValue.value) && fieldDataType == 'array') {
        id = selectedValue.value[0].id;
        if (fetchOptions && fetchOptions.idKey) {
          id = selectedValue.value[0][`${fetchOptions.idKey}`]
            ? selectedValue.value[0][`${fetchOptions.idKey}`].toString()
            : '';
        }
      } else {
        id = selectedValue.value.id;
        if (fetchOptions && fetchOptions.valueKey) {
          id = selectedValue.value[fetchOptions.idKey];
        }
      }
      //updateValue
      if (
        this.props.fieldId.includes('registrationYear') &&
        ValidationUtils.checkValueExists(id)
      ) {
        if (this.props.fetchOptions && this.props.fetchOptions.url) {
          const lastItem = this.props.fetchOptions.url.substring(
            this.props.fetchOptions.url.lastIndexOf('/') + 1,
          );
          if (
            lastItem &&
            !(lastItem == id || lastItem == id - 1 || lastItem == id + 1)
          ) {
            const fieldData = {};
            let isValid = true;
            if (Array.isArray(fieldData) && fieldData.length > 0) {
              isValid = false;
            } else if (!Array.isArray(fieldData)) {
              isValid = Validations.validate(
                fieldData,
                validations,
                attributes,
                formData,
                this.props.formDetails,
              );
            }
            this.props.setFormData(
              {
                key: fieldId,
                value: fieldData,
                valid: isValid ? false : true,
                constraints: constraints,
                fetchOptions: this.props.fetchOptions,
                attributes: attributes,
                error: isValid,
                fieldDataType: this.props.fieldDataType,
                dependentFields: this.props.dependentFields,
                validations: validations,
                fieldDataTypeId: this.props.fieldDataTypeId,
              },
              this.props.formDetails,
            );
          }
        }
      }
    }

    if (!apiOptions && fetchOptions && !fetchOptions.async) {
      this.getData();
    }
  }

  getData = () => {
    const {fieldId, callApibasedOnUrl, attributes} = this.props;
    if (this.state.fetch && callApibasedOnUrl) {
      this.setState({
        fetch: false,
      });
      const url = this.getUrl(this.props);
      this.setState({
        url: url,
      });
      if (!(attributes && attributes.autoComplete)) {
        callApibasedOnUrl(url, fieldId);
      }
    }
  };

  componentDidUpdate(prevProps, prevState) {
    const {callApibasedOnUrl, fieldId, attributes} = this.props;
    const newUrl = this.getUrl(this.props);
    if (newUrl != this.state.url && callApibasedOnUrl) {
      this.setState({
        url: newUrl,
      });
      if (!(attributes && attributes.autoComplete)) {
        callApibasedOnUrl(newUrl, fieldId);
      }
    }
  }

  getUrl = data => {
    const {
      fieldId,
      callApibasedOnUrl,
      fetchOptions,
      formData,
      dependsOn,
      formDetails,
    } = data;
    let url = '';
    if (fetchOptions && callApibasedOnUrl) {
      const dependsOnFormData = FormPrefillUtils.createDependsOnFormData(
        fieldId,
        formData,
        dependsOn,
        formDetails,
      );
      url = fetchOptions.url;
      if (fetchOptions.param) {
        for (let i = 0; i < fetchOptions.param.length; i++) {
          const paramObj = fetchOptions.param[i];
          const dependsOnValue =
            dependsOnFormData && dependsOnFormData.size
              ? dependsOnFormData.get(paramObj)
              : FormPrefillUtils.checkValueInFormData(paramObj, formData, formDetails);
          let value = '';
          if (
            dependsOnValue &&
            Object.prototype.toString.call(dependsOnValue) === '[object Object]'
          ) {
            value = dependsOnValue.id;
            if (fetchOptions && fetchOptions.idKey) {
              value = dependsOnValue[fetchOptions.idKey];
            }
          } else if (ValidationUtils.checkValueExists(dependsOnValue)) {
            value = dependsOnValue;
          }
          if (value) {
            url = url.replace(`:${paramObj}`, value);
          }
        }
      }
    }
    return url;
  };

  /**
   * Validate and set data
   */
  setData = (data, attributes) => {
    const {
      fieldId,
      validations,
      constraints,
      fetchOptions,
      formData,
    } = this.props;
    this.updateState(fieldId, data, attributes, fieldData => {
      if (this.props.setFormData) {
        if (this.props.isMonthYear) {
          if (this.props.setFormData) {
            this.props.setFormData(
              {
                key: fieldId,
                value: fieldData,
              },
              true,
            );
          }
        } else {
          let isValid = true;
          if (Array.isArray(fieldData) && fieldData.length > 0) {
            isValid = false;
          } else if (!Array.isArray(fieldData)) {
            isValid = Validations.validate(
              fieldData,
              validations,
              attributes,
              formData,
              this.props.formDetails,
            );
          }
          this.props.setFormData(
            {
              key: fieldId,
              value: fieldData,
              valid: isValid ? false : true,
              constraints: constraints,
              fetchOptions: this.props.fetchOptions,
              attributes: attributes,
              error: isValid,
              fieldDataType: this.props.fieldDataType,
              dependentFields: this.props.dependentFields,
              validations: validations,
              fieldDataTypeId: this.props.fieldDataTypeId,
            },
            this.props.formDetails,
          );
          if (this.props.onChange) {
            this.props.onChange({
              key: fieldId,
              value: fieldData,
              valid: isValid ? false : true,
            });
          }
        }
      }
    });
  };

  /**
   * Update single and multiselect values
   */
  updateState = (fieldId, data, attributes, callback) => {
    let id = data.id || data.value;
    if (this.props.fetchOptions && this.props.fetchOptions.idKey) {
      id = data[this.props.fetchOptions.idKey];
    }
    let selectedOption = new Map(this.state.selectedOption);
    selectedOption = FormPrefillUtils.setSelection(selectedOption, attributes, data, id);
    if (callback) {
      let fieldData = data;
      if (attributes && attributes.multiple) {
        fieldData = [...selectedOption.keys()];
      }
      callback(fieldData);
    }
  };

  render() {
    const {isVisible, closeModal, showAll} = this.props;
    let availableInEdata0Options = null;
    let options = this.state.options;

    if (this.props.fieldId == 'variantId') {
      let modelYearId = null;
      const modelYearData = this.props.formData.get('modelYear');
      if (
        modelYearData &&
        modelYearData.value &&
        ValidationUtils.checkValueExists(modelYearData.value.id)
      ) {
        modelYearId = modelYearData.value.id;
      }
      if (modelYearId && modelYearId > 1994 && !showAll) {
        availableInEdata0Options = this.state.options.filter(
          option => option.availableInEdata == 0,
        );
        let isValueInAvailableInEdata0Options = null;

        if (
          availableInEdata0Options &&
          availableInEdata0Options.length &&
          this.props.selectedValue &&
          this.props.selectedValue.value &&
          ValidationUtils.checkValueExists(this.props.selectedValue.value.id)
        ) {
          isValueInAvailableInEdata0Options = availableInEdata0Options.find(
            element => element.id == this.props.selectedValue.value.id,
          );
        }
        if (!isValueInAvailableInEdata0Options) {
          options = this.state.options.filter(
            option => option.availableInEdata == 1,
          );
        } else {
          availableInEdata0Options = null;
        }
      }
    }
    return (
      <DropDownItem
        {...this.props}
        isVisible={isVisible && !this.state.isAppRestarting}
        closeModal={closeModal}
        options={options}
        setData={this.setData}
        selectedOption={this.state.selectedOption}
      />
    );
  }
}

export default ModalDropDown;
ModalDropDown.defaultProps = {
  selectedOption: new Map(),
  options: [],
  isMonthYear: false,
};
