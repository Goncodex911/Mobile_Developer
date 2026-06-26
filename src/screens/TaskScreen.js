import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '../context/TaskContext';
import TaskItem from '../components/TaskItem';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { today, formatDate } from '../utils/dateHelper';

const TaskScreen = () => {
  const { tasks, addTask, deleteTask, toggleTask, currentUser } = useTaskContext();
  const [searchText, setSearchText] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title.toLowerCase().includes(searchText.toLowerCase());
    const matchFilter =
      filter === 'all' ? true : filter === 'active' ? !task.completed : task.completed;
    return matchSearch && matchFilter;
  });

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      completed: false,
      createdAt: today(),
      date: today(),
    };
    addTask(newTask);
    setNewTaskTitle('');
    setShowModal(false);
  };

  const todayDate = today();
  const todayTasks = tasks.filter((t) => t.date === todayDate);
  const completedToday = todayTasks.filter((t) => t.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerGreeting}>Xin chào, {currentUser?.fullName?.split(' ').slice(-1)[0]} 👋</Text>
          <Text style={styles.headerTitle}>Công việc của bạn</Text>
          <Text style={styles.headerSub}>
            Hôm nay, {completedToday}/{todayTasks.length} task hoàn thành
          </Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {currentUser?.fullName?.charAt(0) || 'U'}
            </Text>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color={COLORS.gray} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm công việc..."
          placeholderTextColor={COLORS.gray}
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText ? (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.gray} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {['all', 'active', 'done'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterTab, filter === f && styles.filterTabActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Tất cả' : f === 'active' ? 'Chưa xong' : 'Hoàn thành'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task Count */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>
          {filteredTasks.length} công việc
        </Text>
      </View>

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="clipboard-outline" size={60} color={COLORS.grayBorder} />
            <Text style={styles.emptyTitle}>Không có task nào</Text>
            <Text style={styles.emptySubtitle}>Nhấn nút + để thêm task mới</Text>
          </View>
        }
      />

      {/* FAB Add Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setShowModal(true)} activeOpacity={0.8}>
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            onPress={() => setShowModal(false)}
            activeOpacity={1}
          />
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Thêm Task Mới</Text>
            <Text style={styles.modalSub}>Ngày: {formatDate(today())}</Text>

            <View style={styles.modalInputWrapper}>
              <Ionicons name="create-outline" size={20} color={COLORS.gray} style={{ marginRight: 10 }} />
              <TextInput
                style={styles.modalInput}
                placeholder="Nhập tên công việc..."
                placeholderTextColor={COLORS.gray}
                value={newTaskTitle}
                onChangeText={setNewTaskTitle}
                autoFocus
                onSubmitEditing={handleAddTask}
                returnKeyType="done"
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => { setShowModal(false); setNewTaskTitle(''); }}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addBtn, !newTaskTitle.trim() && styles.addBtnDisabled]}
                onPress={handleAddTask}
                disabled={!newTaskTitle.trim()}
              >
                <Ionicons name="add" size={18} color={COLORS.white} />
                <Text style={styles.addText}>Thêm Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: SIZES.padding,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayBorder,
  },
  headerGreeting: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    ...FONTS.semiBold,
  },
  headerTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.text,
    marginTop: 2,
  },
  headerSub: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.white,
    ...FONTS.bold,
    fontSize: SIZES.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 14,
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    marginTop: 12,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.grayLight,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
  },
  filterTabActive: {
    backgroundColor: COLORS.primaryBg,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: SIZES.xs,
    color: COLORS.gray,
    ...FONTS.medium,
  },
  filterTextActive: {
    color: COLORS.primary,
    ...FONTS.semiBold,
  },
  countRow: {
    paddingHorizontal: SIZES.padding,
    paddingTop: 12,
    paddingBottom: 6,
  },
  countText: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    ...FONTS.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  listContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: 100,
    paddingTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: SIZES.lg,
    ...FONTS.semiBold,
    color: COLORS.gray,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 28,
    paddingBottom: Platform.OS === 'ios' ? 44 : 28,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.grayBorder,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: SIZES.xxl,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: 4,
  },
  modalSub: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginBottom: 20,
  },
  modalInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.grayLight,
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
    marginBottom: 20,
  },
  modalInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.grayLight,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
  },
  cancelText: {
    color: COLORS.textLight,
    ...FONTS.semiBold,
    fontSize: SIZES.md,
  },
  addBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  addBtnDisabled: {
    opacity: 0.5,
  },
  addText: {
    color: COLORS.white,
    ...FONTS.semiBold,
    fontSize: SIZES.md,
  },
});

export default TaskScreen;
