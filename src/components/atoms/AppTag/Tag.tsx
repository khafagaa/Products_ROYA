import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type Props = {
  label: string;
};

export const Tag = ({label}: Props) => (
  <View style={styles.container}>
    <Text style={styles.text}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#003049',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  text: {color: '#fff', fontSize: 12},
});
