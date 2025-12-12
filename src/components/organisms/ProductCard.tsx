import React, {useState} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import {Images} from '@assets/images';
import {Tag} from '@components/atoms';
import {ProductType} from '@models/product';

type Props = {
  product: ProductType;
  deleteMode: boolean;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
  onDelete?: () => void;
};

const ProductCard = ({
  product,
  deleteMode,
  isSelected,
  onToggleSelect,
  onDelete,
}: Props) => {
  const [imageError, setImageError] = useState(false);

  const handlePress = (id: number) => {
    deleteMode && onToggleSelect(id);
  };
  return (
    <TouchableOpacity
      onLongPress={onDelete}
      style={styles.card}
      onPress={() => handlePress(product.id)}
      activeOpacity={0.7}>
      <FastImage
        source={{uri: product.image}}
        style={styles.image}
        defaultSource={Images.defualtImage}
        resizeMode="cover"
      />

      <View style={styles.row}>
        {deleteMode && (
          <TouchableOpacity
            style={[styles.checkbox, isSelected && styles.checkboxSelected]}
            onPress={() => onToggleSelect(product.id)}>
            {isSelected && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>
        )}

        <View style={{flex: 1}}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price}</Text>

          <View style={styles.tagsRow}>
            {product?.tags?.map(tag => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#E3E3E3',
    padding: 12,
    margin: 6,
    borderRadius: 12,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  row: {flexDirection: 'row', alignItems: 'flex-start'},
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#003049',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxSelected: {
    backgroundColor: '#003049',
  },
  checkmark: {
    color: '#fff',
    fontWeight: 'bold',
  },
  title: {fontSize: 16, fontWeight: 'bold', marginBottom: 4},
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#003049',
    marginBottom: 6,
  },
  tagsRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 5},
});

export default ProductCard;
