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

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, googleLogin } = useAuth();
  const { setCurrentUser } = useTaskContext();

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Vui lòng nhập đầy đủ thông tin đăng ký');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Định dạng email không hợp lệ');
      return;
    }

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await register(name.trim(), email.trim().toLowerCase(), password);
      
      if (result.success) {
        const user = result.data?.user || result.user || {};
        // Đồng bộ hóa người dùng vào TaskContext để hiển thị thông tin
        setCurrentUser({
          fullName: user.username || user.name || '',
          username: user.username || '',
          email: user.email || '',
          password: '••••••••',
          role: 'Thành viên',
          avatar: user.avatar || '',
          phone: user.phone || '',
        });

        Alert.alert('Thành công', 'Đăng ký tài khoản thành công!', [
          { text: 'OK', onPress: () => navigation.replace('Main') }
        ]);
      } else {
        setError(result.message || 'Đăng ký thất bại, vui lòng thử lại');
      }
    } catch (err) {
      setError('Không thể kết nối đến máy chủ');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialRegister = async (provider) => {
    if (provider === 'google') {
      setGoogleEmail('nguyenhieuthuan0301qb@gmail.com');
      setGoogleName('Nguyen Hieu Thuan');
      setShowGoogleModal(true);
    } else {
      Alert.alert('Thông báo', 'Tính năng đang được phát triển');
    }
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
      const result = await googleLogin(
        mockToken,
        googleEmail.trim().toLowerCase(),
        googleName.trim() || googleEmail.split('@')[0],
        'https://lh3.googleusercontent.com/a/default-user'
      );

      if (result.success) {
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
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Logo Brand */}
          <View style={styles.brandContainer}>
            <View style={styles.brandRow}>
              <Ionicons name="time" size={24} color="#E91E8C" style={styles.brandIcon} />
              <Text style={styles.brandText}>ONTIME</Text>
            </View>
            <TouchableOpacity style={styles.helpButton} onPress={() => Alert.alert('Hỗ trợ', 'Liên hệ thuan@ontime.vn')}>
              <Ionicons name="help-circle-outline" size={20} color="#8892A4" />
            </TouchableOpacity>
          </View>

          {/* Main Card */}
          <View style={styles.card}>
            <Text style={styles.title}>Đăng ký tài khoản</Text>
            <Text style={styles.subtitle}>
              Bắt đầu hành trình làm việc hiệu quả của bạn ngay hôm nay.
            </Text>

            {/* Tên đăng nhập Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>TÊN ĐĂNG NHẬP</Text>
              <View style={[styles.inputWrapper, error && !name && styles.inputError]}>
                <Ionicons name="person-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nhập tên người dùng"
                  placeholderTextColor="#B0BAC8"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    setError('');
                  }}
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Email Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>GMAIL</Text>
              <View style={[styles.inputWrapper, error && !email && styles.inputError]}>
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
              </View>
            </View>

            {/* Mật khẩu Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>MẬT KHẨU</Text>
              <View style={[styles.inputWrapper, error && !password && styles.inputError]}>
                <Ionicons name="lock-closed-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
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
                    size={18}
                    color="#8892A4"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Xác nhận Mật khẩu Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>XÁC NHẬN MẬT KHẨU</Text>
              <View style={[styles.inputWrapper, error && !confirmPassword && styles.inputError]}>
                <Ionicons name="shield-checkmark-outline" size={18} color="#8892A4" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#B0BAC8"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setError('');
                  }}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeBtn}
                >
                  <Ionicons
                    name={showConfirmPassword ? 'eye' : 'eye-off-outline'}
                    size={18}
                    color="#8892A4"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Hiển thị lỗi */}
            {error ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={16} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Nút Đăng ký */}
            <TouchableOpacity
              style={[styles.registerBtn, loading && styles.registerBtnDisabled]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              <View style={styles.registerBtnContent}>
                <Text style={styles.registerBtnText}>
                  {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                </Text>
                {!loading && <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>

            {/* Dòng phân cách mạng xã hội */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Hoặc đăng ký bằng</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Các nút mạng xã hội */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => handleSocialRegister('google')}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-google" size={18} color="#EA4335" style={styles.socialIcon} />
                <Text style={styles.socialBtnText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialBtn}
                onPress={() => handleSocialRegister('github')}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-github" size={18} color="#24292E" style={styles.socialIcon} />
                <Text style={styles.socialBtnText}>Github</Text>
              </TouchableOpacity>
            </View>

            {/* Chuyển sang màn hình Đăng nhập */}
            <View style={styles.loginRedirectRow}>
              <Text style={styles.redirectText}>Đã có tài khoản? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.redirectLink}>Đăng nhập ngay</Text>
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
              <Text style={styles.modalTitle}>Liên kết Google</Text>
            </View>
            <Text style={styles.modalDesc}>
              Nhập email và tên tài khoản Google của bạn để mô phỏng liên kết đăng ký.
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
                <Text style={styles.modalBtnConfirmText}>Đồng ý</Text>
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
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
  },
  brandContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandIcon: {
    marginRight: 6,
  },
  brandText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#E91E8C',
    letterSpacing: 0.5,
  },
  helpButton: {
    padding: 4,
    borderRadius: 20,
    backgroundColor: '#EEF2F6',
  },
  card: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 10,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 1,
    marginBottom: 6,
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
  inputError: {
    borderColor: '#EF4444',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 13,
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
    marginVertical: 10,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
    flex: 1,
  },
  registerBtn: {
    backgroundColor: '#C2186D', // Deep magenta/purple
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 18,
    shadowColor: '#C2186D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  registerBtnDisabled: {
    opacity: 0.7,
  },
  registerBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  registerBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    fontSize: 11,
    color: '#94A3B8',
    paddingHorizontal: 10,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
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
    paddingVertical: 12,
  },
  socialIcon: {
    marginRight: 8,
  },
  socialBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  loginRedirectRow: {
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

export default RegisterScreen;
