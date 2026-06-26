import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

// 10.0.2.2 = địa chỉ đặc biệt của Android Emulator để kết nối về máy host
// (tương đương localhost/127.0.0.1 trên máy tính của bạn)
// Nếu dùng thiết bị thật: đổi thành IP LAN của máy bạn (vd: http://192.168.x.x:5000/api)
export const API_URL = 'http://10.0.2.2:5000/api';

// Helper: chuẩn hóa user object từ backend → shape dùng trong app
const normalizeUser = (user) => ({
  fullName: user.username || user.name || '',
  username: user.username || '',
  email: user.email || '',
  avatar: user.avatar || '',
  phone: user.phone || '',
  provider: user.provider || 'local',
  role: 'Thành viên',
  password: '••••••••',
});

export const AuthProvider = ({ children }) => {
  const [currentStudent, setCurrentStudent] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true); // Kiểm tra auto-login

  // ─── Auto-login: khôi phục phiên từ AsyncStorage khi mở app ───────────────
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const [storedToken, storedUser] = await Promise.all([
          AsyncStorage.getItem('authToken'),
          AsyncStorage.getItem('currentUser'),
        ]);
        if (storedToken && storedUser) {
          setAuthToken(storedToken);
          setCurrentStudent(JSON.parse(storedUser));
        }
      } catch (e) {
        console.warn('Không thể khôi phục phiên đăng nhập:', e);
      } finally {
        setIsLoadingAuth(false);
      }
    };
    restoreSession();
  }, []);

  // ─── Lưu / Xóa phiên vào AsyncStorage ─────────────────────────────────────
  const saveSession = async (token, user) => {
    try {
      await Promise.all([
        AsyncStorage.setItem('authToken', token),
        AsyncStorage.setItem('currentUser', JSON.stringify(user)),
      ]);
    } catch (e) {
      console.warn('Không thể lưu phiên đăng nhập:', e);
    }
  };

  const clearSession = async () => {
    try {
      await Promise.all([
        AsyncStorage.removeItem('authToken'),
        AsyncStorage.removeItem('currentUser'),
      ]);
    } catch (e) {
      console.warn('Không thể xóa phiên đăng nhập:', e);
    }
  };

  // ─── Đăng nhập thường ──────────────────────────────────────────────────────
  const loginAPI = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        const normalized = normalizeUser(data.data.user);
        setCurrentStudent(normalized);
        setAuthToken(data.data.token);
        await saveSession(data.data.token, normalized);
      }
      return data;
    } catch (error) {
      console.error('Lỗi login API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Đăng ký mới ───────────────────────────────────────────────────────────
  const registerAPI = async (username, email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      if (data.success) {
        const normalized = normalizeUser(data.data.user);
        setCurrentStudent(normalized);
        setAuthToken(data.data.token);
        await saveSession(data.data.token, normalized);
      }
      return data;
    } catch (error) {
      console.error('Lỗi register API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Đăng nhập Google (mock token) ─────────────────────────────────────────
  const googleLoginAPI = async (idToken, email, name) => {
    try {
      const response = await fetch(`${API_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken, email, name }),
      });
      const data = await response.json();
      if (data.success) {
        const normalized = normalizeUser(data.data.user);
        setCurrentStudent(normalized);
        setAuthToken(data.data.token);
        await saveSession(data.data.token, normalized);
      }
      return data;
    } catch (error) {
      console.error('Lỗi google login API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Gửi OTP (Quên mật khẩu) ───────────────────────────────────────────────
  const sendOtpAPI = async (email) => {
    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return await response.json();
    } catch (error) {
      console.error('Lỗi gửi OTP API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Xác thực OTP ──────────────────────────────────────────────────────────
  const verifyOtpAPI = async (email, otp) => {
    try {
      const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      return await response.json();
    } catch (error) {
      console.error('Lỗi xác thực OTP API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Đặt lại mật khẩu ──────────────────────────────────────────────────────
  const resetPasswordAPI = async (email, otp, newPassword) => {
    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      return await response.json();
    } catch (error) {
      console.error('Lỗi reset mật khẩu API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Cập nhật hồ sơ ────────────────────────────────────────────────────────
  const updateProfileAPI = async (name, phone, avatar, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify({ name, phone, avatar, password }),
      });
      const data = await response.json();
      if (data.success) {
        const normalized = normalizeUser(data.data.user);
        setCurrentStudent(normalized);
        await AsyncStorage.setItem('currentUser', JSON.stringify(normalized));
      }
      return data;
    } catch (error) {
      console.error('Lỗi updateProfile API:', error);
      return { success: false, message: 'Không thể kết nối tới máy chủ' };
    }
  };

  // ─── Đăng xuất ─────────────────────────────────────────────────────────────
  const logout = async () => {
    // Gọi server logout nếu có token (best-effort)
    if (authToken) {
      try {
        await fetch(`${API_URL}/auth/logout`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${authToken}` },
        });
      } catch (_) {}
    }
    setCurrentStudent(null);
    setAuthToken(null);
    await clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        currentStudent,
        authToken,
        isLoadingAuth,
        login: loginAPI,
        register: registerAPI,
        googleLogin: googleLoginAPI,
        sendOtp: sendOtpAPI,
        verifyOtp: verifyOtpAPI,
        resetPassword: resetPasswordAPI,
        updateProfile: updateProfileAPI,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
