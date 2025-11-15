import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  TextInput,
  Button
} from 'react-native';
//import GridImageView from './GridImageView';
import AdvancedGridImageView from './AdvancedGridImageView';

const App = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Sample initial data
  const sampleImages = [
    {
      id: 1,
      uri: 'https://picsum.photos/300/300?random=1',
      title: 'Mountain View',
      description: 'Beautiful mountain landscape',
      timestamp: '2024-01-15',
      likes: 24
    },
    {
      id: 2,
      uri: 'https://picsum.photos/300/300?random=2',
      title: 'Ocean Beach',
      description: 'Sunset at the beach',
      timestamp: '2024-01-14',
      likes: 42
    },
    {
      id: 3,
      uri: 'https://picsum.photos/300/300?random=3',
      title: 'Forest Path',
      description: 'Peaceful forest walk',
      timestamp: '2024-01-13',
      likes: 18
    },
    {
      id: 4,
      uri: 'https://picsum.photos/300/300?random=4',
      title: 'City Lights',
      description: 'Urban nightscape',
      timestamp: '2024-01-12',
      likes: 56
    },
    {
      id: 5,
      uri: 'https://picsum.photos/300/300?random=5',
      title: 'Winter Snow',
      description: 'Snowy mountain peak',
      timestamp: '2024-01-11',
      likes: 31
    },
    {
      id: 6,
      uri: 'https://picsum.photos/300/300?random=6',
      title: 'Autumn Colors',
      description: 'Fall foliage',
      timestamp: '2024-01-10',
      likes: 29
    }
  ];

  // Simulate API call
  useEffect(() => {
    const loadImages = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      setImages(sampleImages);
      setLoading(false);
    };

    loadImages();
  }, []);

  const handleImagePress = (image, index) => {
    console.log('Image pressed:', image.title, 'at index:', index);
    setSelectedImage(image);
    setModalVisible(true);
  };

  const handleImageLongPress = (image, index) => {
    Alert.alert(
      'Image Options',
      `What would you like to do with "${image.title}"?`,
      [
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteImage(image.id)
        },
        {
          text: 'Share',
          onPress: () => shareImage(image)
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  const deleteImage = (imageId) => {
    setImages(prev => prev.filter(img => img.id !== imageId));
    Alert.alert('Success', 'Image deleted successfully');
  };

  const shareImage = (image) => {
    // In a real app, you would use the Share API here
    Alert.alert('Share', `Sharing: ${image.title}`);
  };

  const addNewImage = () => {
    if (!newImageUrl.trim()) {
      Alert.alert('Error', 'Please enter a valid image URL');
      return;
    }

    const newImage = {
      id: Date.now(), // Simple ID generation
      uri: newImageUrl,
      title: `Image ${images.length + 1}`,
      description: 'Newly added image',
      timestamp: new Date().toISOString().split('T')[0],
      likes: 0
    };

    setImages(prev => [newImage, ...prev]);
    setNewImageUrl('');
    setUploadModalVisible(false);
    Alert.alert('Success', 'Image added successfully!');
  };

  const likeImage = (imageId) => {
    setImages(prev =>
      prev.map(img =>
        img.id === imageId ? { ...img, likes: img.likes + 1 } : img
      )
    );
  };

  const refreshImages = () => {
    setLoading(true);
    // Simulate refresh
    setTimeout(() => {
      setImages([...sampleImages].sort(() => Math.random() - 0.5));
      setLoading(false);
    }, 1500);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading Images...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Photo Gallery</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={refreshImages}
          >
            <Text style={styles.headerButtonText}>Refresh</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setUploadModalVisible(true)}
          >
            <Text style={styles.headerButtonText}>Add Image</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats Bar */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          {images.length} images • {images.reduce((sum, img) => sum + img.likes, 0)} total likes
        </Text>
      </View>

      {/* Grid View */}
      <AdvancedGridImageView
        images={images}
        onImagePress={handleImagePress}
        onImageLongPress={handleImageLongPress}
        numColumns={2}
        spacing={10}
        emptyMessage="No images found. Add some images to get started!"
      />

      {/* Image Detail Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        {selectedImage && (
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedImage.title}</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalContent}>
              <Image
                source={{ uri: selectedImage.uri }}
                style={styles.modalImage}
                resizeMode="contain"
              />
              
              <View style={styles.imageInfo}>
                <Text style={styles.imageDescription}>
                  {selectedImage.description}
                </Text>
                <Text style={styles.imageMeta}>
                  Uploaded: {selectedImage.timestamp}
                </Text>
                
                <View style={styles.likesContainer}>
                  <Text style={styles.likesCount}>
                    {selectedImage.likes} likes
                  </Text>
                  <TouchableOpacity
                    style={styles.likeButton}
                    onPress={() => likeImage(selectedImage.id)}
                  >
                    <Text style={styles.likeButtonText}>❤️ Like</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </Modal>

      {/* Add Image Modal */}
      <Modal
        visible={uploadModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setUploadModalVisible(false)}
      >
        <View style={styles.uploadModalContainer}>
          <View style={styles.uploadModalContent}>
            <Text style={styles.uploadModalTitle}>Add New Image</Text>
            
            <TextInput
              style={styles.textInput}
              placeholder="Enter image URL"
              value={newImageUrl}
              onChangeText={setNewImageUrl}
              autoCapitalize="none"
              autoCorrect={false}
            />
            
            <TextInput
              style={styles.textInput}
              placeholder="Image title (optional)"
              onChangeText={(text) => {
                // You can add title functionality here
              }}
            />
            
            <View style={styles.uploadModalButtons}>
              <Button
                title="Cancel"
                onPress={() => setUploadModalVisible(false)}
                color="#666"
              />
              <Button
                title="Add Image"
                onPress={addNewImage}
                color="#007AFF"
              />
            </View>
            
            {/* Preview */}
            {newImageUrl ? (
              <View style={styles.previewContainer}>
                <Text style={styles.previewText}>Preview:</Text>
                <Image
                  source={{ uri: newImageUrl }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
              </View>
            ) : (
              <Text style={styles.helpText}>
                Enter a valid image URL to see preview
              </Text>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    marginTop: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f8f8',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  headerButtons: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
  headerButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    padding: 16,
    backgroundColor: '#f0f0f0',
  },
  statsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
  },
  modalContent: {
    flex: 1,
  },
  modalImage: {
    width: '100%',
    height: 300,
  },
  imageInfo: {
    padding: 16,
  },
  imageDescription: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  imageMeta: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  likesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  likesCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  likeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
  },
  likeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  uploadModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  uploadModalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    maxHeight: '80%',
  },
  uploadModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  uploadModalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  previewContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  previewText: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  previewImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
  },
  helpText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 16,
    fontStyle: 'italic',
  },
});

export default App;