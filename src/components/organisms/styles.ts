import {ms, v} from '@utils/responsive';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  contentStyle: {gap: ms(10), paddingBottom: v(100)},
  card: {
    flex: 1,
    backgroundColor: '#EBECF1',
    padding: 12,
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

export default styles;
