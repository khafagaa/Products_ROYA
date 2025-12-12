import {h, ms, v} from '@utils/responsive';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#003049',
    borderRadius: ms(16),
    paddingHorizontal: h(16),
    gap: h(12),
    marginBottom: v(12),
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    padding: 0,
    margin: 0,
    minHeight: v(60),
    maxWidth: '95%',
    alignSelf: 'center',
  },
});

export default styles;
