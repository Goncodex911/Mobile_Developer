import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const ProfileScreen = ({ navigation }) => {
  const { currentUser, tasks, setCurrentUser } = useTaskContext();
  const { updateProfile, logout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(currentUser?.fullName || '');
  const [phoneInput, setPhoneInput] = useState(currentUser?.phone || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const efficiency = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const handleEditToggle = () => {
    if (isEditing) {
      setIsEditing(false);
      setNameInput(currentUser?.fullName || '');
      setPhoneInput(currentUser?.phone || '');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setIsEditing(true);
      setNameInput(currentUser?.fullName || '');
      setPhoneInput(currentUser?.phone || '');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  const handleSave = async () => {
    if (!nameInput.trim()) {
      Alert.alert('Lỗi', 'Họ và tên không được để trống');
      return;
    }

    if (newPassword) {
      if (newPassword.length < 8) {
        Alert.alert('Lỗi', 'Mật khẩu mới phải có ít nhất 8 ký tự');
        return;
      }
      if (newPassword !== confirmPassword) {
        Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp');
        return;
      }
    }

    setLoading(true);
    try {
      const result = await updateProfile(
        nameInput.trim(),
        phoneInput.trim(),
        currentUser?.avatar || '',
        newPassword ? newPassword : undefined
      );

      if (result.success) {
        const updatedUser = result.data?.user || result.user || {};
        setCurrentUser({
          ...currentUser,
          fullName: updatedUser.username || updatedUser.name || '',
          phone: updatedUser.phone || '',
          avatar: updatedUser.avatar || '',
          password: newPassword ? '••••••••' : currentUser.password,
        });
        Alert.alert('Thành công', 'Cập nhật thông tin thành công');
        setIsEditing(false);
        setNewPassword('');
        setConfirmPassword('');
      } else {
        Alert.alert('Thất bại', result.message || 'Không thể cập nhật thông tin');
      }
    } catch (err) {
      Alert.alert('Lỗi', 'Lỗi kết nối máy chủ');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc muốn đăng xuất không?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: async () => {
            await logout();
            setCurrentUser(null);
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  const InfoRow = ({ icon, label, value, action }) => (
    <View style={styles.infoRow}>
      <View style={[styles.infoIcon, { backgroundColor: COLORS.primaryBg }]}>
        <Ionicons name={icon} size={20} color={COLORS.primary} />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
      {action}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Hồ sơ cá nhân</Text>
          <Ionicons name="settings-outline" size={22} color={COLORS.text} />
        </View>

        {/* Profile Hero */}
        <View style={styles.heroSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {currentUser?.fullName?.charAt(0) || 'U'}
              </Text>
            </View>
            <View style={styles.editBadge}>
              <Ionicons name="pencil" size={12} color={COLORS.white} />
            </View>
          </View>
          <Text style={styles.heroName}>{currentUser?.fullName}</Text>
          <View style={styles.roleChip}>
            <Ionicons name="shield-checkmark" size={12} color={COLORS.primary} />
            <Text style={styles.roleText}>{currentUser?.role || 'Thành viên'}</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: COLORS.primary }]}>{totalTasks}</Text>
            <Text style={styles.statLabel}>Tổng Task</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: COLORS.success }]}>{completedTasks}</Text>
            <Text style={styles.statLabel}>Hoàn thành</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Ionicons name="flash" size={22} color={COLORS.warning} />
            <Text style={[styles.statVal, { color: COLORS.warning }]}>{efficiency}%</Text>
            <Text style={styles.statLabel}>Hiệu suất</Text>
          </View>
        </View>

        {/* Personal Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>THÔNG TIN CÁ NHÂN</Text>
            <TouchableOpacity onPress={handleEditToggle}>
              <Text style={styles.editText}>{isEditing ? 'Hủy' : 'Chỉnh sửa'}</Text>
            </TouchableOpacity>
          </View>

          {isEditing ? (
            <View style={styles.editForm}>
              {/* Họ và tên input */}
              <View style={styles.editField}>
                <Text style={styles.editLabel}>HỌ VÀ TÊN</Text>
                <View style={styles.editInputWrapper}>
                  <Ionicons name="person-circle-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.editInput}
                    value={nameInput}
                    onChangeText={setNameInput}
                    placeholder="Nhập họ và tên"
                    placeholderTextColor="#B0BAC8"
                  />
                </View>
              </View>

              {/* Số điện thoại input */}
              <View style={styles.editField}>
                <Text style={styles.editLabel}>SỐ ĐIỆN THOẠI</Text>
                <View style={styles.editInputWrapper}>
                  <Ionicons name="call-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.editInput}
                    value={phoneInput}
                    onChangeText={setPhoneInput}
                    placeholder="Nhập số điện thoại"
                    placeholderTextColor="#B0BAC8"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Mật khẩu mới input */}
              <View style={styles.editField}>
                <Text style={styles.editLabel}>MẬT KHẨU MỚI (ĐỂ TRỐNG NẾU KHÔNG ĐỔI)</Text>
                <View style={styles.editInputWrapper}>
                  <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.editInput}
                    value={newPassword}
                    onChangeText={setNewPassword}
                    placeholder="Mật khẩu mới (ít nhất 8 ký tự)"
                    placeholderTextColor="#B0BAC8"
                    secureTextEntry={!showNewPassword}
                  />
                  <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)}>
                    <Ionicons
                      name={showNewPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={COLORS.gray}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Xác nhận mật khẩu mới input */}
              <View style={styles.editField}>
                <Text style={styles.editLabel}>XÁC NHẬN MẬT KHẨU MỚI</Text>
                <View style={styles.editInputWrapper}>
                  <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.editInput}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Nhập lại mật khẩu mới"
                    placeholderTextColor="#B0BAC8"
                    secureTextEntry={!showConfirmPassword}
                  />
                  <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    <Ionicons
                      name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={20}
                      color={COLORS.gray}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <View>
              <InfoRow
                icon="person-circle-outline"
                label="HỌ VÀ TÊN"
                value={currentUser?.fullName}
              />

              <View style={styles.divider} />

              <InfoRow
                icon="at-circle-outline"
                label="TÊN TÀI KHOẢN / EMAIL"
                value={currentUser?.username}
              />

              <View style={styles.divider} />

              <InfoRow
                icon="call-outline"
                label="SỐ ĐIỆN THOẠI"
                value={currentUser?.phone || 'Chưa cập nhật'}
              />

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <View style={[styles.infoIcon, { backgroundColor: COLORS.primaryBg }]}>
                  <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>MẬT KHẨU</Text>
                  <Text style={styles.infoValue}>
                    {showPassword ? currentUser?.password : '••••••••'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.eyeBtn}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          {isEditing && (
            <TouchableOpacity 
              style={[styles.saveBtn, loading && { opacity: 0.7 }]} 
              onPress={handleSave}
              disabled={loading}
            >
              <Ionicons name="save-outline" size={18} color={COLORS.white} />
              <Text style={styles.saveBtnText}>
                {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
            <Text style={styles.logoutText}>Đăng xuất</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayBorder,
  },
  headerTitle: { fontSize: SIZES.xxl, ...FONTS.bold, color: COLORS.text },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayBorder,
  },
  avatarWrapper: { position: 'relative', marginBottom: 14 },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarText: { fontSize: 38, color: COLORS.white, ...FONTS.bold },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  heroName: { fontSize: SIZES.xxl, ...FONTS.bold, color: COLORS.text, marginBottom: 8 },
  roleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  roleText: { fontSize: SIZES.xs, color: COLORS.primary, ...FONTS.semiBold },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: SIZES.xxl, ...FONTS.extraBold },
  statLabel: { fontSize: SIZES.xs, color: COLORS.textLight, marginTop: 2, ...FONTS.medium },
  statDivider: { width: 1, height: 40, backgroundColor: COLORS.grayBorder },
  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 11,
    ...FONTS.semiBold,
    color: COLORS.textLight,
    letterSpacing: 1.2,
  },
  editText: { fontSize: SIZES.sm, color: COLORS.primary, ...FONTS.semiBold },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: { flex: 1 },
  infoLabel: {
    fontSize: 10,
    ...FONTS.semiBold,
    color: COLORS.textLight,
    letterSpacing: 1,
    marginBottom: 2,
  },
  infoValue: { fontSize: SIZES.md, color: COLORS.text, ...FONTS.medium },
  divider: { height: 1, backgroundColor: COLORS.grayBorder, marginVertical: 12, marginLeft: 52 },
  eyeBtn: { padding: 8 },
  actionsSection: {
    paddingHorizontal: SIZES.padding,
    marginTop: 20,
    gap: 12,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  saveBtnText: { color: COLORS.white, ...FONTS.semiBold, fontSize: SIZES.md },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
    borderWidth: 1.5,
    borderColor: COLORS.danger + '40',
  },
  logoutText: { color: COLORS.danger, ...FONTS.semiBold, fontSize: SIZES.md },
  editForm: {
    gap: 14,
  },
  editField: {
    width: '100%',
  },
  editLabel: {
    fontSize: 9,
    ...FONTS.semiBold,
    color: COLORS.textLight,
    letterSpacing: 1,
    marginBottom: 6,
  },
  editInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FE',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
    paddingHorizontal: 12,
  },
  editInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: SIZES.sm,
    color: COLORS.text,
  },
  inputIcon: {
    marginRight: 10,
  },
});

export default ProfileScreen;
