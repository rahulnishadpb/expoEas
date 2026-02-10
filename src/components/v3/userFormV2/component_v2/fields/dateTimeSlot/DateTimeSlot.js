import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import dayjs from '../../../../utils/dayJs';
import { calWidth } from '../../../utils/formHelpers';
import { isEmpty } from '../../../../utils/jsUtils';
import { styles } from './style';

const DateTimeSlot = (props) => {
  const {
    fieldHeading = "",
    fieldId,
    fieldIdx,
    attributes = {},
    value = [],
    error,
    validations,
    onChange = () => null,
    isMobile,
  } = props;

  const {
    width = "100%",
    slots = [],
  } = attributes;

  const [dateData, setDateData] = useState([]);
  const [selectedDate, setSelectedDate] = useState({});
  const [selectedSlot, setSelectedSlot] = useState({});
  const [startIndex, setStartIndex] = useState(0);
  const containerRef = useRef(null);

  const totalBoxes = 10;
  const visibleBoxes = 5;
  const shiftAmount = 5;
  const maxIndex = totalBoxes - visibleBoxes;

  const handleLeft = () => {
    setStartIndex((prev) => Math.max(prev - shiftAmount, 0));
  };

  const handleRight = () => {
    setStartIndex((prev) => Math.min(prev + shiftAmount, maxIndex));
  };

  const isNotToday = (data) => {
    const inputDate = dayjs(`${data.date} ${data.month} ${dayjs().year()}`, 'D MMM YYYY');
    return !inputDate.isSame(dayjs(), 'day');
  };

  const isSlotValid = (slot) => {
    if(!slot) return;
    if(!isEmpty(selectedDate) && isNotToday(selectedDate)) return true;
    const now = dayjs();  
    const isAfter5PM = now.hour() >= 17;
    if( isAfter5PM ) return true;
    const {endTime = ''} = slot;
    const targetTime = dayjs().startOf('day').add(dayjs(endTime, 'hh:mm A').hour(), 'hour').add(dayjs(endTime, 'hh:mm A').minute(), 'minute');
    const timeRemainingInMinutes = targetTime.diff(now, 'minute');
    if (timeRemainingInMinutes < 60) return false;
    return targetTime.isAfter(now);
  };

  const initializeDate = () => {
    const dates = [];
    const now = new Date();
    const isAfter5PM = now.getHours() >= 17; // If time is equal to or greater than 5 PM skip the current date. 
    for (let i = isAfter5PM ? 1 : 0; i < 10; i++) {
      const days = dayjs().add(i, 'day');
      dates.push({
        day: days.format('ddd'),           // Tue
        date: days.format('DD'),          // 27
        month: days.format('MMM')       // May
      });
    }
    setDateData(dates);
  };

  const prefillDateAndSlot = () => {
    const m = dayjs(value[0]);
    setSelectedDate({
      date: m.format('DD'),
      day: m.format('ddd'),
      month: m.format('MMM')
    });

    const startTime = dayjs(value[0]).format('h:mm A');
    const endTime = dayjs(value[1]).format('h:mm A');
    const selectedSlotIndex = slots.findIndex((item) => item.startTime == startTime && item.endTime == endTime);

    if (selectedSlotIndex !== -1) setSelectedSlot(slots[selectedSlotIndex]);
  };

  const handleSelection = (date) => {
    if (!isEmpty(selectedDate) && selectedDate.date == date.date) {
      if (!isEmpty(selectedSlot)) setSelectedSlot({});
      setSelectedDate({});
      return;
    }
    setSelectedDate(date);
  };

  const handleSlotSelection = (slot) => {
    if (!isEmpty(selectedSlot) && selectedSlot.id == slot.id) {
      setSelectedSlot({});
      return;
    }
    setSelectedSlot(slot);
  };

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isEmpty(selectedDate) || isEmpty(selectedSlot)) {
      onChange(undefined, fieldId, fieldIdx);
      return;
    }
    const { startTime, endTime } = selectedSlot;
    const day = selectedDate.date;
    const month = selectedDate.month;
    const year = new Date().getFullYear();
    const start = new Date(`${day} ${month} ${year} ${startTime}`).toString();
    const end = new Date(`${day} ${month} ${year} ${endTime}`).toString();
    const data = `${start},${end}`;
    onChange(data, fieldId, fieldIdx);
  }, [selectedDate, selectedSlot]);

  useEffect(() => {
    initializeDate();
    if (Array.isArray(value) && value.length !== 0) prefillDateAndSlot();
  }, []);

  return (
    <View style={[styles.customDateTimeSlotPicker, calWidth(width)]}>
      {fieldHeading && (
        <Text style={styles.customDateTimeSlotPickerTitle}>{fieldHeading}</Text>
      )}
      
      <View style={styles.boxWeek}>
        <TouchableOpacity
          style={[styles.navButton, startIndex === 0 && styles.navButtonDisabled]}
          onPress={handleLeft}
          disabled={startIndex === 0}
        >
          <View style={styles.left} />
        </TouchableOpacity>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.boxWeekUl}
          ref={containerRef}
        >
          {dateData?.map((date) => (
            <TouchableOpacity
              key={`${date.day}-${date.date}-${date.month}`}
              style={[
                styles.buttonList,
                selectedDate.date === date.date && styles.buttonListSelected
              ]}
              onPress={() => handleSelection(date)}
            >
              <Text style={styles.buttonListWeek}>
                {`${date.day}`}
              </Text>
              <Text style={styles.buttonListMonth}>
                {`${date.date} ${date.month}`}
              </Text>
              {selectedDate.date === date.date && (
                <View style={styles.slotChecked} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <TouchableOpacity
          style={[styles.navButton, startIndex >= maxIndex && styles.navButtonDisabled]}
          onPress={handleRight}
          disabled={startIndex >= maxIndex}
        >
          <View style={styles.right} />
        </TouchableOpacity>
      </View>

      <Text style={styles.slotTitle}>
        Slots to select
      </Text>
      
      <View style={styles.slotBtnContainer}>
        {slots?.map((slot) => {
          if (isSlotValid(slot)) {
            return (
              <TouchableOpacity
                key={slot.id}
                style={[
                  styles.slot,
                  selectedSlot.id === slot.id && styles.slotSelected
                ]}
                onPress={() => handleSlotSelection(slot)}
              >
                <Text style={[
                  styles.slotText,
                  selectedSlot.id === slot.id && styles.slotTextSelected
                ]}>
                  {`${slot.startTime} - ${slot.endTime}`}
                </Text>
              </TouchableOpacity>
            );
          }
          return null;
        })}
      </View>
      
      {(!isEmpty(selectedDate) && !isEmpty(selectedSlot)) ? (
        <View style={styles.slotMsg}>
          <Image
            source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/call-icon.svg" }}
            style={styles.callIcon}
            resizeMode="contain"
          />
          <Text style={styles.slotMsgText}>
            Our advisor will get in touch with you before visiting.
          </Text>
        </View>
      ) : null}
      
      {error && !error.isValid && (
        <Text style={styles.slotError}>
          {error?.errorMessage}
        </Text>
      )}
    </View>
  );
};

export default DateTimeSlot;
