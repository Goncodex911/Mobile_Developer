import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Timer for OTP resend countdown
  const [countdown, setCountdown] = useState(0);

  const { sendOtp, resetPassword } = useAuth();

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleSendOtp = async () => {
    if (!email.trim()) {
      setError('Vui lòng nhập địa chỉ Gmail');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Định dạng email không hợp lệ');
      return;
    }

    setSendingOtp(true);
    setError('');
    setSuccessMessage('');

    try {
      const result = await sendOtp(email.trim().toLowerCase());
      if (result.success) {
        setSuccessMessage('Mã OTP đã được gửi! Hãy kiểm tra hộp thư.');
        setCountdown(60); // 60s cooldown
      } else {
        setError(result.message || 'Không thể gửi mã OTP, vui lòng kiểm tra email');
      }
    } catch (err) {
      setError('Không thể kết nối đến máy chủ');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email.trim() || !otp.trim() || !newPassword) {
      setError('Vui lòng điền đầy đủ Gmail, mã OTP và mật khẩu mới');
      return;
    }

    if (otp.trim().length !== 6) {
      setError('Mã OTP phải gồm 6 chữ số');
      return;
    }

    if (newPassword.length < 6) {
      setError('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const result = await resetPassword(email.trim().toLowerCase(), otp.trim(), newPassword);
      if (result.success) {
        Alert.alert('Thành công', 'Mật khẩu của bạn đã được cập nhật!', [
          { text: 'Đăng nhập ngay', onPress: () => navigation.navigate('Login') }
        ]);
      } else {
        setError(result.message || 'Cập nhật thất bại, OTP không đúng hoặc hết hạn');
      }
    } catch (err) {
      setError('Không thể kết nối đến máy chủ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9FE" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Logo Header */}
          <View style={styles.brandContainer}>
            <Text style={styles.brandText}>
              ONTIME <Ionicons name="time" size={18} color="#E91E8C" />
            </Text>
          </View>

          {/* Heading */}
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Cập nhật mật khẩu</Text>
            <Text style={styles.subtitle}>
              Thiết lập mật khẩu mới để tiếp tục hành trình năng suất của bạn.
            </Text>
          </View>

          {/* Card Form */}
          <View style={styles.card}>
            {/* Red left bar element */}
            <View style={styles.leftAccentBar} />

            {/* Email Field with Send Code Button */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>GMAIL</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="mail-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nhập địa chỉ Gmail của bạn"
                  placeholderTextColor="#B0BAC8"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError('');
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                />
                
                {sendingOtp ? (
                  <ActivityIndicator size="small" color="#C2186D" style={styles.sendOtpBtn} />
                ) : (
                  <TouchableOpacity
                    onPress={handleSendOtp}
                    disabled={countdown > 0}
                    style={styles.sendOtpBtn}
                  >
                    <Text style={[
                      styles.sendOtpText,
                      countdown > 0 && styles.sendOtpTextDisabled
                    ]}>
                      {countdown > 0 ? `${countdown}s` : 'Gửi mã'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* OTP Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>MÃ OTP</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="keypad-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nhập mã OTP 6 số"
                  placeholderTextColor="#B0BAC8"
                  value={otp}
                  onChangeText={(text) => {
                    setOtp(text);
                    setError('');
                  }}
                  keyboardType="numeric"
                  maxLength={6}
                />
              </View>
            </View>

            {/* New Password Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>MẬT KHẨU MỚI</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#B0BAC8"
                  value={newPassword}
                  onChangeText={(text) => {
                    setNewPassword(text);
                    setError('');
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={showPassword ? 'eye' : 'eye-off-outline'}
                    size={18}
                    color="#8892A4"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Success or Error alerts */}
            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={16} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {successMessage ? (
              <View style={styles.successContainer}>
                <Ionicons name="checkmark-circle" size={16} color="#22C55E" />
                <Text style={styles.successText}>{successMessage}</Text>
              </View>
            ) : null}

            {/* Action button */}
            <TouchableOpacity
              style={[styles.actionBtn, loading && styles.actionBtnDisabled]}
              onPress={handleResetPassword}
              disabled={loading}
              activeOpacity={0.85}
            >
              <View style={styles.actionBtnContent}>
                <Text style={styles.actionBtnText}>Cập nhật mật khẩu</Text>
                <Ionicons name="refresh-outline" size={16} color="#FFFFFF" />
              </View>
            </TouchableOpacity>

            {/* Go back */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Ionicons name="arrow-back" size={16} color="#C2186D" style={{ marginRight: 4 }} />
              <Text style={styles.backText}>Quay lại Đăng nhập</Text>
            </TouchableOpacity>
          </View>

          {/* Guideline Info Panel */}
          <View style={styles.infoPanel}>
            <Ionicons name="information-circle" size={20} color="#C2186D" style={styles.infoIcon} />
            <Text style={styles.infoPanelText}>
              Vui lòng kiểm tra hộp thư đến của Gmail để nhận mã OTP. Mật khẩu mới của bạn phải có ít nhất 8 ký tự bao gồm cả chữ và số.
            </Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © 2024 ONTIME PRODUCTIVITY SYSTEM. TRANG QUÊN MẬT KHẨU.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9FE',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: '#F9F9FE',
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  brandText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#E91E8C',
    letterSpacing: 1,
  },
  headerTextContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#9C0A52', // Deep purple title
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 20,
  },
  leftAccentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: '#C2186D', // Red left border bar
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 13,
    color: '#334155',
  },
  sendOtpBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  sendOtpText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#C2186D',
  },
  sendOtpTextDisabled: {
    color: '#94A3B8',
  },
  eyeBtn: {
    padding: 6,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 6,
    flex: 1,
  },
  successContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    padding: 10,
    borderRadius: 10,
    marginBottom: 14,
  },
  successText: {
    color: '#15803d',
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 6,
    flex: 1,
  },
  actionBtn: {
    backgroundColor: '#9C0A52', // Deep purple
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    shadowColor: '#9C0A52',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  actionBtnDisabled: {
    opacity: 0.7,
  },
  actionBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  backText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#C2186D',
  },
  infoPanel: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 30,
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  infoPanelText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    color: '#1E40AF',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  footerText: {
    fontSize: 9,
    color: '#94A3B8',
    letterSpacing: 0.8,
    textAlign: 'center',
  },
});

export default ForgotPasswordScreen;
