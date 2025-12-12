import {SearchIcon} from '@assets/svg';
import {h, ms, v} from '@utils/responsive';
import React from 'react';
import {TextInput, TextInputProps, View} from 'react-native';
import styles from './styles';

type Props = TextInputProps & {
  value: string;
};

export const SearchInput = ({value, style, ...rest}: Props) => {
  return (
    <View style={styles.searchContainer}>
      <SearchIcon />
      <TextInput
        style={[styles.searchInput, style]}
        placeholder="Search (min 3 characters)"
        value={value}
        placeholderTextColor={'#fff'}
        {...rest}
      />
    </View>
  );
};
