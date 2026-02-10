import React, {useEffect, useState, useRef} from 'react';
import {View, Text} from 'react-native';
import {fetchOptions} from '../../api/quetionApiCall';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import CheckBox from './CheckBox';
import ButtonWithStaticIcon from '../../../../../common/v2/button/Buttons';
import { useMemo } from 'react';
import createStyles from './style';
import StorageUtils from '../../../../../utilities/StorageUtils';

let previousState = {};
const CheckboxDisclaimer = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const states = useSelector(state => state.quetion);
  const [Option, setOption] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [countryProductId, setCountryProductId] = useState(null);
  const countReff = useRef(0);
  useEffect(() => {
    const res = StorageUtils.getCountryProductId()
    setCountryProductId(res);
  }, []);
  const getCheckBoxValueHandler = value => {
    countReff.current += 1;
    let tranformedArrayEntries = Object.entries(previousState);
    value
      ? (previousState = {...previousState, ...value})
      : (previousState = {...previousState});
    tranformedArrayEntries.map(([key, value], i) => {
      if (value == 1 && countryProductId != 30) {
        delete previousState[key];
      }
    });
    let isValidToGoNextStep = !Object.values(previousState).includes(0);
    if (
      tranformedArrayEntries.length === Option.length &&
      countReff.current > 4 &&
      isValidToGoNextStep
    ) {
      tranformedArrayEntries.map(([key, value], i) => {
        if (countryProductId == 30) {
          if (value === 1) {
            previousState[key] = 0;
          } else if (value === 0) {
            previousState[key] = 1;
          }
        }
      });
      let updatedState = {
        ...states,
        vehicleCondition: {...previousState},
        isBackButtonPressed: false,
        ...(showIndividualFields && {currentIndex: currentIndex + 1}),
      };

      if (props.nextJsonHandler) {
        props.nextJsonHandler(updatedState);
      }
      dispatch(indivisuallScreenQuetion(updatedState));
    }
    console.log('HUu', previousState, value, Object.values(previousState));
  };

  const onProceedPressHandler = () => {
    previousState = {...previousState};
    let tranformedArrayEntries = Object.entries(previousState);

    tranformedArrayEntries.map(([key, value], i) => {
      if (value == 1 && countryProductId != 30) {
        delete previousState[key];
      }
    });
    let isValidToGoNextStep = !Object.values(previousState).includes(0);

    if (
      tranformedArrayEntries.length === Option.length &&
      isValidToGoNextStep
    ) {
      tranformedArrayEntries.map(([key, value], i) => {
        if (countryProductId == 30) {
          if (value === 1) {
            previousState[key] = 0;
          } else if (value === 0) {
            previousState[key] = 1;
          }
        }
      });
      let updatedState = {
        ...states,
        vehicleCondition: {...previousState},
        isBackButtonPressed: false,
        ...(showIndividualFields && {currentIndex: currentIndex + 1}),
      };

      if (props.nextJsonHandler) {
        props.nextJsonHandler(updatedState);
      }
      dispatch(indivisuallScreenQuetion(updatedState));
    }
  };

  useEffect(() => {
    dependFetchOptionHandler();
  }, []);

  const dependFetchOptionHandler = () => {
    setIsLoading(true);
    let fetchOption = {...field.fetchOptions};
    let dependsOn = [...fetchOption.url.split('/:')];
    dependsOn.shift();
    field.dependsOn && field.dependsOn.length > 0
      ? field.dependsOn.map(depend => {
          fetchOption = {
            ...fetchOption,
            url: fetchOption.url.replace(
              ':' + depend,
              states[depend] && states[depend].name != '' && states[depend].name
                ? states[depend].id
                : ':' + depend,
            ),
          };
        })
      : dependsOn.map(depend => {
          fetchOption = {
            ...fetchOption,
            url: fetchOption.url.replace(
              ':' + depend,
              states[depend] && states[depend].name != '' && states[depend].name
                ? states[depend].id
                : ':' + depend,
            ),
          };
        });
    fetchOptions(fetchOption || {}, props.refUrl)
      .then(res => {
        setIsLoading(false);
        // res =
        //   res &&
        //   res.length > 0 &&
        //   res.filter(item => {
        //     if (item.hasOwnProperty('availableInEdata')) {
        //       return item.availableInEdata == 1 && item;
        //     } else {
        //       return item;
        //     }
        //   });
        setOption(res);
        // console.warn('HITTIU', res);
      })
      .catch(err => {
        setIsLoading(false);
        console.log(err, 'Fetch Error');
      });
  };

  return (
    <View>
      <Text numberOfLines={2} style={style.subTitle}>
        {title}
      </Text>
      {!!(Option && Option.length > 0) &&
        Option.map(op => {
          return (
            <CheckBox
              key={op.name + op.id}
              getvalue={getCheckBoxValueHandler}
              id={op.id}
              value={true}
              label={op.name}
            />
          );
        })}
      <Text style={style.disclaimerText}>{field.disclaimer}</Text>
      <ButtonWithStaticIcon
        onPress={() => {
          onProceedPressHandler();
        }}
        title={field.nextButton.title}
      />
    </View>
  );
};

export default React.memo(CheckboxDisclaimer);
