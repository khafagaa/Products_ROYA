import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import {SvgProps} from 'react-native-svg';

type Props = TouchableOpacityProps & {
  Icon?: React.FC<SvgProps>;
  variant?: 'primary' | 'danger';
  containerStyle?: ViewStyle;
};

export const AppButton = ({
  Icon,
  variant = 'primary',
  containerStyle,
  ...rest
}: Props) => {
  const backgroundColor = variant === 'danger' ? '#88304E' : '#003049';

  return (
    <TouchableOpacity
      style={[styles.button, {backgroundColor}, containerStyle]}
      {...rest}>
      {Icon && <Icon />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  label: {color: '#fff', fontWeight: 'bold'},
});
