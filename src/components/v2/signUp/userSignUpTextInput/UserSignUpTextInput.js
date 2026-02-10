import React, {useMemo} from 'react';
import {View, Text, TextInput} from 'react-native';
import createStyles from './style';

const UserSignUpTextInput = () => {
  const style = useMemo(() => createStyles(), []);


  const inputFields = [
    { label: "Full Name", placeholder: "Enter your full name" },
    { label: "Email", placeholder: "Enter your email" },
    { label: "Date of Birth", placeholder: "DD/MM/YYYY" },
  ];

  return (
    <View style={style.inputContainer}>
     {inputFields.map((field, index) => (
      <View key={index} style={style.inputContainer}>
        <Text style={style.labelText}>{field.label}</Text>
        <View style={style.mainContainer}>
          <TextInput placeholder={field.placeholder} style={style.input} />
        </View>
      </View>
    ))}
    </View>
  );
};

export default UserSignUpTextInput;
