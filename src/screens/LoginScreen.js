import React, { useState } from 'react';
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
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useTaskContext } from '../context/TaskContext';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState(''); // đại diện cho Email đăng nhập
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, googleLogin, authToken, isLoadingAuth } = useAuth();
  const { setCurrentUser } = useTaskContext();

  React.useEffect(() => {
    if (!isLoadingAuth && authToken) {
      navigation.replace('Main');
    }
  }, [authToken, isLoadingAuth]);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Vui lòng nhập email và mật khẩu');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await login(username.trim().toLowerCase(), password.trim());

      if (result.success) {
        // Đồng bộ hóa người dùng vào TaskContext để hiển thị thông tin
        const user = result.data?.user || result.user || {};
        setCurrentUser({
          fullName: user.username || user.name || '',
          username: user.username || '',
          email: user.email || '',
          password: '••••••••',
          role: 'Thành viên',
          avatar: user.avatar || '',
          phone: user.phone || '',
        });
        navigation.replace('Main');
      } else {
        setError(result.message || 'Mật khẩu hoặc tài khoản không khớp');
      }
    } catch (err) {
      setError('Không thể kết nối đến máy chủ');
    } finally {
      setLoading(false);
    }
  };

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');

  const handleGoogleLogin = () => {
    setGoogleEmail('');
    setGoogleName('');
    setShowGoogleModal(true);
  };

  const handleGoogleSubmit = async () => {
    if (!googleEmail.trim()) {
      setError('Vui lòng nhập email Google của bạn');
      setShowGoogleModal(false);
      return;
    }

    setShowGoogleModal(false);
    setLoading(true);
    setError('');

    try {
      const mockToken = 'mock_google_token_' + Date.now();
      const result = await googleLogin(mockToken, googleEmail.trim().toLowerCase(), googleName.trim());

      if (result.success) {
        const user = result.data?.user || result.user || {};
        setCurrentUser({
          fullName: user.username || user.name || googleName.trim() || googleEmail.split('@')[0],
          username: user.username || '',
          email: user.email || googleEmail,
          password: '••••••••',
          role: 'Thành viên',
          avatar: user.avatar || 'https://lh3.googleusercontent.com/a/default-user',
          phone: user.phone || '',
        });
        navigation.replace('Main');
      } else {
        setError(result.message || 'Đăng nhập Google thất bại');
      }
    } catch (err) {
      setError('Lỗi đăng nhập Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#C2186D" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Banner */}
          <View style={styles.headerBanner}>
            <View style={styles.circle1} />
            <View style={styles.circle2} />
            <View style={styles.circle3} />

            <View style={styles.logoContainer}>
              <Ionicons name="time" size={42} color="#FFFFFF" />
            </View>
            <Text style={styles.appTitle}>ONTIME</Text>
            <Text style={styles.appSubtitle}>Hành Trình Tăng Năng Suất Làm Việc</Text>
          </View>

          {/* Login Card */}
          <View style={styles.card}>
            <Text style={styles.loginTitle}>Đăng nhập</Text>
            <Text style={styles.loginSubtitle}>
              Nhập thông tin tài khoản của bạn
            </Text>

            {/* Email Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>ĐỊA CHỈ GMAIL</Text>
              <View style={[styles.inputWrapper, error && !username && styles.inputError]}>
                <Ionicons name="mail-outline" size={20} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nhập email (vd: thuan@gmail.com)"
                  placeholderTextColor="#B0BAC8"
                  value={username}
                  onChangeText={(text) => {
                    setUsername(text);
                    setError('');
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.fieldContainer}>
              <View style={styles.passwordHeader}>
                <Text style={styles.fieldLabel}>MẬT KHẨU</Text>
                <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                  <Text style={styles.forgotText}>Quên mật khẩu?</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.inputWrapper, error && !password && styles.inputError]}>
                <Ionicons name="lock-closed-outline" size={20} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nhập mật khẩu"
                  placeholderTextColor="#B0BAC8"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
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
                    size={20}
                    color="#8892A4"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Error Display */}
            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={16} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Text style={styles.loginBtnText}>
                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </Text>
            </TouchableOpacity>

            {/* Social Divider */}
            <View style={styles.socialDividerContainer}>
              <View style={styles.socialDividerLine} />
              <Text style={styles.socialDividerText}>Hoặc đăng nhập bằng</Text>
              <View style={styles.socialDividerLine} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={handleGoogleLogin}
                activeOpacity={0.75}
              >
                <Ionicons name="logo-google" size={18} color="#EA4335" style={{ marginRight: 8 }} />
                <Text style={styles.socialBtnText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => Alert.alert('Thông báo', 'Đang phát triển đăng nhập GitHub')}
                activeOpacity={0.75}
              >
                <Ionicons name="logo-github" size={18} color="#1A1A2E" style={{ marginRight: 8 }} />
                <Text style={styles.socialBtnText}>Github</Text>
              </TouchableOpacity>
            </View>

            {/* Demo quick login */}
            <View style={styles.demoContainer}>
              <Text style={styles.demoTitle}>Tài khoản demo hệ thống:</Text>
              <TouchableOpacity
                style={styles.demoChip}
                onPress={() => { setUsername('nguyenhieuthuan0301qb@gmail.com'); setPassword('thuan123456'); }}
              >
                <Text style={styles.demoText}>nguyenhieuthuan0301qb@gmail.com / thuan123456</Text>
              </TouchableOpacity>
            </View>

            {/* Register redirect */}
            <View style={styles.registerRedirectRow}>
              <Text style={styles.redirectText}>Chưa có tài khoản? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.redirectLink}>Đăng ký ngay</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={showGoogleModal}
        onRequestClose={() => setShowGoogleModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Ionicons name="logo-google" size={24} color="#EA4335" />
              <Text style={styles.modalTitle}>Đăng nhập Google</Text>
            </View>
            <Text style={styles.modalDesc}>
              Nhập email và tên tài khoản Google của bạn để mô phỏng đăng nhập.
            </Text>

            <View style={styles.modalForm}>
              <Text style={styles.modalLabel}>ĐỊA CHỈ EMAIL GOOGLE</Text>
              <View style={styles.modalInputWrapper}>
                <Ionicons name="mail-outline" size={18} color="#8892A4" style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.modalInput}
                  placeholder="Nhập email Google của bạn"
                  placeholderTextColor="#B0BAC8"
                  value={googleEmail}
                  onChangeText={setGoogleEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>

              <Text style={[styles.modalLabel, { marginTop: 14 }]}>HỌ VÀ TÊN</Text>
              <View style={styles.modalInputWrapper}>
                <Ionicons name="person-outline" size={18} color="#8892A4" style={{ marginRight: 8 }} />
                <TextInput
                  style={styles.modalInput}
                  placeholder="Nhập họ và tên (không bắt buộc)"
                  placeholderTextColor="#B0BAC8"
                  value={googleName}
                  onChangeText={setGoogleName}
                />
              </View>
            </View>

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.modalBtnCancel]}
                onPress={() => setShowGoogleModal(false)}
              >
                <Text style={styles.modalBtnCancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.modalBtnConfirm]}
                onPress={handleGoogleSubmit}
              >
                <Text style={styles.modalBtnConfirmText}>Đăng nhập</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#C2186D', // Match OnTime branding (deep pink)
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerBanner: {
    backgroundColor: '#C2186D',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 40,
    overflow: 'hidden',
    position: 'relative',
  },
  circle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -60,
    right: -60,
  },
  circle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: -20,
    left: -40,
  },
  circle3: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: 20,
    left: 40,
  },
  logoContainer: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1.5,
  },
  appSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    fontWeight: '500',
  },
  card: {
    flex: 1,
    backgroundColor: '#F8F9FE',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingTop: 28,
  },
  loginTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  loginSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 14,
  },
  passwordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 1,
    marginBottom: 6,
  },
  forgotText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#C2186D',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1E293B',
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
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
    flex: 1,
  },
  loginBtn: {
    backgroundColor: '#C2186D',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
    shadowColor: '#C2186D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  loginBtnDisabled: {
    opacity: 0.7,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  socialDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  socialDividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  socialDividerText: {
    fontSize: 11,
    color: '#94A3B8',
    paddingHorizontal: 10,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 11,
  },
  socialBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  demoContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 8,
    fontWeight: '600',
  },
  demoChip: {
    backgroundColor: '#FFF0F7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FF6BB5',
  },
  demoText: {
    fontSize: 11,
    color: '#C2186D',
    fontWeight: '700',
  },
  registerRedirectRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  redirectText: {
    fontSize: 13,
    color: '#64748B',
  },
  redirectLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C2186D',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalDesc: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 16,
  },
  modalForm: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 1,
    marginBottom: 6,
  },
  modalInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FE',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  modalInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    color: '#1E293B',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnCancel: {
    backgroundColor: '#F1F5F9',
  },
  modalBtnCancelText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  modalBtnConfirm: {
    backgroundColor: '#C2186D',
  },
  modalBtnConfirmText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default LoginScreen;
