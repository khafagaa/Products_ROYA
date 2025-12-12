import React from 'react';
import {FlatList, FlatListProps, ListRenderItem} from 'react-native';

import ProductCard from '@components/organisms/ProductCard';
import {ProductType} from '@models/product';
import styles from './styles';

type Props = {
  products: ProductType[];
  numColumns: number;
  deleteMode: boolean;
  selected: number[];
  onToggleSelect: (id: number) => void;
  onDelete?: () => void;
} & Partial<FlatListProps<ProductType>>;

const ProductList = ({
  products,
  numColumns,
  deleteMode,
  selected,
  onToggleSelect,
  onDelete,
}: Props) => {
  const renderItem: ListRenderItem<ProductType> = ({item}) => (
    <ProductCard
      product={item}
      deleteMode={deleteMode}
      isSelected={selected.includes(item.id)}
      onToggleSelect={onToggleSelect}
      onDelete={onDelete}
    />
  );

  const keyExtractor = (item: ProductType, index: number) => item.id.toString();
  return (
    <FlatList
      data={products}
      key={numColumns}
      numColumns={numColumns}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentStyle}
      initialNumToRender={10}
    />
  );
};

export default ProductList;
