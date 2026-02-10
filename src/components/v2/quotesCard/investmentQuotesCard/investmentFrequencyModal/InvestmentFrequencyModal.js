import react, {useMemo, useState} from 'react';
import {View, Text, Modal, TouchableOpacity, Image} from 'react-native';
import createStyles from './styleModal';
import {useSelector} from 'react-redux';
import Icons from '../../../../../utilities/IconsV2';
import {SafeAreaView} from 'react-native-safe-area-context';
import Strings from '../../../../../utilities/Strings';
import getColors from '../../../../../utilities/Color';
import {frequencyOptions} from '../../../../../utilities/Constants';

const InvestmentFrequencyModal = ({
  visible,
  onClose,
  singleQuotes,
  userSelectionHandler,
  onFrequencySelect,
  availableFrequencies = [],
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [selectedOption, setSelectedOption] = useState(null);

  // Filter frequency options to only show available ones
  const availableOptions = frequencyOptions.filter(option =>
    availableFrequencies.some(available => available.id === option.id),
  );

  const handleFrequencySelect = frequency => {
    setSelectedOption(frequency); // only highlight, don't call API here
  };

  const handleProceed = () => {
    if (selectedOption) {
      // 🔹 Now only call handlers when user confirms
      if (onFrequencySelect) {
        onFrequencySelect(selectedOption);
      }
    }
    onClose();
  };

  if (!visible) return null;

  const Colors = getColors();

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}>
      <SafeAreaView style={style.halfmodalMainSection}>
        {/* Close Button */}
        <TouchableOpacity onPress={onClose}>
          <Image
            style={style.halfmodalCloseIcon}
            resizeMode="contain"
            source={Icons.IC_CLOSEBLACK}
          />
        </TouchableOpacity>

        {/* Modal Content */}
        <View style={style.modalContainer}>
          <View style={style.quesContainer}>
            <Text style={style.questionText}>
              {Strings.THE_PAYMENT_FREQUENCY}
            </Text>
          </View>
          <Text style={style.selectText}>{Strings.PLEASE_SELECT_ANY}</Text>

          {/* Options */}
          <View
            style={[
              style.optionSection,
              availableOptions.length === 1 && {justifyContent: 'center'}, // center if only one option
            ]}>
            {availableOptions.map((option, index) => {
              const isSelected = selectedOption?.id === option.id;
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    style.optionButton,
                    isSelected && style.optionButtonSelected,
                    availableOptions.length === 1 && {width: '95%'}, // full width if single option
                  ]}
                  onPress={() => handleFrequencySelect(option)}>
                  <Text
                    style={[
                      style.optionText,
                      isSelected && style.optionTextSelected,
                    ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Proceed Button */}
          <TouchableOpacity
            style={[
              style.clickContainer,
              !selectedOption && {backgroundColor: Colors.CLICK_DISABLE},
            ]}
            disabled={!selectedOption}
            onPress={handleProceed}>
            <Text style={style.clickText}>{Strings.PROCEED}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default InvestmentFrequencyModal;
