import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  StatusBar,
  View,
  Text,
  Pressable,
} from 'react-native';

import ProductDetailScreen from './screens/Productdetailscreen';
import LoginSimpleScreen from './screens/Loginsimplescreen';
import SignInScreen from './screens/Signinscreen';
import SignUpScreen from './screens/Signupscreen';

export default function App() {
  const [screen, setScreen] = useState(1);

  const renderScreen = () => {
    switch (screen) {
      case 1: return <ProductDetailScreen />;
      case 2: return <LoginSimpleScreen />;
      case 3: return <SignInScreen />;
      case 4: return <SignUpScreen />;
      default: return <ProductDetailScreen />;
    }
  };

  const labels = ['Product', 'Login', 'SignIn', 'SignUp'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />

      {/* Nội dung màn hình - chiếm toàn bộ không gian còn lại */}
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>

      {/* Thanh navbar - nằm ở dưới cùng */}
      <View style={styles.navBar}>
        {labels.map((label, index) => {
          const num = index + 1;
          const isActive = screen === num;
          return (
            <Pressable
              key={num}
              style={[styles.navBtn, isActive && styles.navBtnActive]}
              onPress={() => setScreen(num)}>
              <Text style={[styles.navText, isActive && styles.navTextActive]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  navBtnActive: {
    backgroundColor: '#7c4dff',
  },
  navText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '500',
  },
  navTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  screenContainer: {
    flex: 1,
  },
});