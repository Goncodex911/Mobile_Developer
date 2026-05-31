import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ProductDetailScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Ảnh sản phẩm */}
      <View style={styles.imageContainer}>
        <Image
          source={{uri: 'https://img.icons8.com/color/200/administrator-male--v1.png'}}
          style={styles.productImage}
          resizeMode="cover"
        />
      </View>

      {/* Thông tin sản phẩm */}
      <View style={styles.infoContainer}>
        <Text style={styles.productName}>Product Name ABC</Text>
        <Text style={styles.productPrice}>500.000đ</Text>
        <Text style={styles.productDescription}>
          Detailed product description here...
        </Text>
      </View>

      {/* Nút bấm */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0ff',
  },
  imageContainer: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    borderStyle: 'dashed',
  },
  productImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#4fc3f7',
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    minHeight: 160,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    borderStyle: 'dashed',
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 16,
    color: '#e53935',
    fontWeight: '600',
    marginBottom: 8,
  },
  productDescription: {
    fontSize: 14,
    color: '#888',
    lineHeight: 20,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    gap: 12,
  },
  button: {
    backgroundColor: '#7c4dff',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});