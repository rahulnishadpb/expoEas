import React, {useMemo, useState} from 'react';
import {Image, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import CompundSelectionCardContainer from './CompundSelectionCardContainer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import CompoundDobInput from '../dobInput/CompoundDobInput';
import CustomTooltip from '../../../../../common/tooltip/CustomTooltip';
import createStyles from './style';
const CompundContainer = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  value,
  from = null,
  nextJsonHandler = () => {},
  errorFields = {},
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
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

  const fields = (field, i) => {
    switch (field.fieldType) {
      case 'dropdown':
      case 'inputWithOptions':
      case 'simpleDropdown':
        return (
          <CompundSelectionCardContainer
            field={field}
            title={field.label}
            showIndividualFields={false}
            value={states[field.fieldId]}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
          />
        );
      case 'date':
      case 'dobPicker':
        return (
          <CompoundDobInput
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            key={i}
            currentIndex={i}
            value={states[field.fieldId]}
            isBackButtonPressed={false}
            useAsCalender={false}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
          />
        );

        break;

      default:
        break;
    }
  };
  const createForm = compoundFields => {
    return (
      <View style={{width: '95%', marginHorizontal: '2.5%'}}>
        <View style={style.subTitleContainer}>
          {field?.descriptionHeading && (
            <Text numberOfLines={4} style={style.descriptionHeading}>
              {field.descriptionHeading}
            </Text>
          )}
        </View>
        <View style={style.subTitleContainer}>
          {field?.description && (
            <Text numberOfLines={4} style={style.subDescription}>
              {field.description}
            </Text>
          )}
          {field?.description && field?.info && (
            <CustomTooltip text={field?.info}>
              <Image
                style={[style.informationIcon, {marginLeft: '5%'}]}
                resizeMode="contain"
                source={require('../../../../../assets/v2/information.png')}
              />
            </CustomTooltip>
          )}
        </View>
        {compoundFields.fields.map((field, i) => {
          return (
            <View key={field.label} style={{marginVertical: '2.5%'}}>
              {fields(field, i)}
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <View>
      <View>{createForm(field)}</View>
    </View>
  );
};

export default CompundContainer;
