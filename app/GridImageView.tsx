import React from 'react';
import {
  View,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text
} from 'react-native';

const { width } = Dimensions.get('window');

const GridImageView = ({ images, onImagePress, numColumns = 3 }) => {
  // Calculate image size based on screen width and number of columns
  const imageSize = (width - 20) / numColumns; // 20 for margins

  const renderImageItem = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.imageContainer, { width: imageSize, height: imageSize }]}
      onPress={() => onImagePress && onImagePress(item, index)}
    >
      <Image
        source={{ uri: item.uri }}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={renderImageItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 5,
  },
  imageContainer: {
    margin: 5,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default GridImageView;