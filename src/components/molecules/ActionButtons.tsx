import React from 'react';
import {StyleSheet, View} from 'react-native';

import {SortEnums} from '@constants/enums';
import {AppButton} from '@components/atoms';
import {Delete, Sorting, SortingDown, SortingUp} from '@assets/svg';

type Props = {
  onSort: () => void;
  onDelete: () => void;
  deleteMode: boolean;
  sortOrder: SortEnums;
};

const ActionButtons = ({onSort, onDelete, deleteMode, sortOrder}: Props) => {
  const switchSort = () => {
    switch (sortOrder) {
      case SortEnums.ASC:
        return SortingUp;

      case SortEnums.DESC:
        return SortingDown;

      default:
        return Sorting;
    }
  };
  const sortLabel = `Sort by Price ${switchSort()}`;
  const deleteLabel = deleteMode ? 'Confirm Delete' : 'Delete Selected';

  return (
    <View style={styles.container}>
      <AppButton Icon={switchSort()} onPress={onSort} />
      <AppButton
        Icon={Delete}
        onPress={onDelete}
        variant="danger"
        containerStyle={styles.deleteButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  deleteButton: {backgroundColor: '#b30000'},
});

export default ActionButtons;
