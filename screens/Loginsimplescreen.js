import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

export default function LoginSimpleScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={{uri: 'https://img.icons8.com/color/100/administrator-male--v1.png'}}
          style={styles.avatar}
          resizeMode="contain"
        />
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        {/* 2 nút Login / Cancel */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Vùng trống phía dưới */}
      <View style={styles.bottomArea} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#8888cc',
  },
  avatarContainer: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#8888cc',
    backgroundColor: '#f0f0ff',
  },
  avatar: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  formContainer: {
    padding: 16,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#8888cc',
  },
  input: {
    borderWidth: 1,
    borderColor: '#7c7cd4',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 6,
  },
  button: {
    backgroundColor: '#5c5caa',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 28,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  bottomArea: {
    flex: 1,
    backgroundColor: '#f0f0ff',
  },
});