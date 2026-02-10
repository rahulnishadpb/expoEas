import React from 'react'
import { Text, StyleSheet } from 'react-native'

function ErrorMsg({ error }) {
  return (
    <Text style={styles.errorText}>{error}</Text>
  )
}

const styles = StyleSheet.create({
  errorText: {
    color: '#ff0000', // Red color for error text
    fontSize: 12,
    marginTop: 4,
    fontWeight: '400'
  }
})

export default ErrorMsg
