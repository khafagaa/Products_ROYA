import React, {useMemo, useState} from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';

import {SearchInput} from '@components/atoms/AppSearch/SearchInput';
import ActionButtons from '@components/molecules/ActionButtons';
import ProductList from '@components/organisms/ProductList';
import ProductsJson from '@constants/ProductData.json';
import {ProductsType} from '@models/product';
import {SortEnums} from '@constants/enums';

export default function ProductsScreen() {
  const [products, setProducts] = useState<ProductsType>(ProductsJson);
  const [search, setSearch] = useState('');
  const [deleteMode, setDeleteMode] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [sortOrder, setSortOrder] = useState<SortEnums>(SortEnums.ASC);

  const toggleSelect = (id: number) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  };

  const handleDelete = () => {
    if (!deleteMode) {
      setDeleteMode(true);
      return;
    }

    setProducts(prev => prev.filter(item => !selected.includes(item.id)));
    setSelected([]);
    setDeleteMode(false);
  };

  const handleSortToggle = () => {
    console.log(`her ${sortOrder}`);
    switch (sortOrder) {
      case SortEnums.ASC:
        console.log(`here`);
        setSortOrder(prev => (prev = SortEnums.DESC));
        break;
      case SortEnums.DESC:
        setSortOrder(prev => (prev = SortEnums.DEFAULT));
        break;
      default:
        setSortOrder(prev => (prev = SortEnums.ASC));
        break;
    }
  };

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const baseList =
      normalizedSearch.length >= 3
        ? products.filter(product => {
            const matchesTitle = product?.title
              .toLowerCase()
              .includes(normalizedSearch);
            const matchesTags = product?.tags?.some(tag =>
              tag.toLowerCase().includes(normalizedSearch),
            );

            return matchesTitle || matchesTags;
          })
        : products;

    if (sortOrder === SortEnums.DEFAULT) return [...baseList];
    return [...baseList].sort((a, b) =>
      sortOrder === SortEnums.ASC ? a.price - b.price : b.price - a.price,
    );
  }, [products, search, sortOrder]);

  const {width, height} = useWindowDimensions();
  const numColumns = height >= width ? 1 : 2;

  return (
    <View style={styles.container}>
      <SearchInput value={search} onChangeText={setSearch} />
      <ActionButtons
        deleteMode={deleteMode}
        onDelete={handleDelete}
        onSort={handleSortToggle}
        sortOrder={sortOrder}
      />

      <ProductList
        products={filteredProducts}
        numColumns={numColumns}
        deleteMode={deleteMode}
        selected={selected}
        onToggleSelect={toggleSelect}
        onDelete={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, backgroundColor: '#fff'},
});
