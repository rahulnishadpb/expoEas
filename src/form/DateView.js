import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Platform} from 'react-native';
import DateTimePicker from 'react-native-modal-datetime-picker';
import moment from 'moment';

const DateView = props => {
  const {labelText, dobInputContainer, inputStyle, inputContainer} =
    props.commonStyle;
  const {field, onChange, value, placeholderTextColor} = props;
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const handleConfirm = date => {
    const formattedDate = moment(date).format('DD/MM/YYYY');
    setSelectedDate(formattedDate);
    onChange && onChange(formattedDate);
    hideDatePicker();
  };

  const getMaxMinDate = () => {
    const d = new Date();
    let minDate = new Date(d.getFullYear() - 99, d.getMonth(), d.getDate());
    let maxDate = new Date(d.getFullYear() + 99, d.getMonth(), d.getDate());

    let rangeValidate = field?.validations?.filter(
      validation => validation?.type == 'range',
    );
    if (rangeValidate?.length) {
      rangeValidate = rangeValidate?.[rangeValidate?.length - 1];
    }
    if (rangeValidate?.subType == 'age') {
      minDate = new Date(
        d.getFullYear() - rangeValidate?.max,
        d.getMonth(),
        d.getDate(),
      );
      maxDate = new Date(
        d.getFullYear() - rangeValidate?.min,
        d.getMonth(),
        d.getDate(),
      );
    } else if (rangeValidate?.subType == 'date') {
      minDate = rangeValidate?.min
        ? moment(rangeValidate?.min, 'DD/MM/YYYY').toDate()
        : minDate;
      maxDate = rangeValidate?.max
        ? moment(rangeValidate?.max, 'DD/MM/YYYY').toDate()
        : maxDate;
    }
    return {
      minDate,
      maxDate,
    };
  };

  const maxMinDate = getMaxMinDate();

  const isDOBField = field?.fieldId?.toLowerCase().includes('dateofbirth');

  let actualDate = moment(new Date(), 'DD/MM/YYYY').toDate();
  if (!value && (field?.fieldId == 'dateOfBirth' || isDOBField)) {
    actualDate = new Date();
    actualDate.setFullYear(actualDate.getFullYear() - 30);
  } else if (field?.value) {
    const timestamp1 = field?.value || value;
    const timestamp2 = new Date();
    const isBeforeDate = moment(timestamp1).isBefore(timestamp2, 'days');

    actualDate = isBeforeDate
      ? moment(new Date(), 'DD/MM/YYYY').toDate()
      : moment(field?.value || value, 'DD/MM/YYYY').toDate();
  }

  return (
    <View>
      <View style={inputContainer}>
        <Text style={labelText}>{field?.label}</Text>
      </View>
      <TouchableOpacity style={dobInputContainer} onPress={showDatePicker}>
        <Text
          style={[
            inputStyle,
            {color: placeholderTextColor},
            field?.value ? labelText : null,
          ]}>
          {field?.value ? field?.value : field?.placeholder}
        </Text>
      </TouchableOpacity>

      <DateTimePicker
        isVisible={isDatePickerVisible}
        mode="date"
        display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        // maximumDate={new Date()} // Restrict future dates
        date={actualDate ? actualDate : maxMinDate?.maxDate}
        maximumDate={maxMinDate?.maxDate}
        minimumDate={maxMinDate?.minDate}
      />
    </View>
  );
};

export default DateView;
