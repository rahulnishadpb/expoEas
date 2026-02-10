import React, { useState, useMemo } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import createStyles from './style';

const MaturityCard = ({ maturityInfo }) => {
  const styles = useMemo(() => createStyles(), []);
  
  const { label = '', info = '', rate = '', value = '', unit = '', year = '' } = maturityInfo;
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label} ;</Text>
      <Text style={styles.value}>{`${unit} ${value}`}</Text>
      <Text style={styles.rate}>{rate}</Text>
      {!!info.length && (
        <View style={styles.mtInfo}>
          <Pressable onPress={() => setShowTooltip(!showTooltip)}>
            <Icon name="info" size={16} color={styles.iconColor} style={styles.icon} />
          </Pressable>
          {showTooltip && <MaturityInfoTooltip info={info} styles={styles} />}
        </View>
      )}
      <Text style={styles.year}>{year}</Text>
    </View>
  );
};

const MaturityInfoTooltip = ({ info, styles }) => {
  return (
    <View style={styles.tooltip}>
      {info.map((item, index) => (
        <View key={index} style={styles.tooltipItem}>
          <Text style={item?.isStarred ? styles.star : styles.arrow}>
            {item?.isStarred ? '*' : '➢'}
          </Text>
          <Text style={styles.tooltipText}>{item.text}</Text>
        </View>
      ))}
    </View>
  );
};


export default MaturityCard;
