import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  Modal,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '../context/TaskContext';
import CalendarDay from '../components/CalendarDay';
import TaskItem from '../components/TaskItem';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import {
  formatDate,
  toISO,
  today,
  getDaysInMonth,
  getFirstDayOfMonth,
  monthNamesVN,
} from '../utils/dateHelper';

const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

const CalendarScreen = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTaskContext();
  const now = new Date();

  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState(toISO(now));
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const todayISO = today();

  const getDateTasks = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter((t) => t.date === dateStr);
  };

  const getSelectedTasks = () => {
    return tasks.filter((t) => t.date === selectedDate);
  };

  const handleDayPress = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    addTask({
      id: Date.now(),
      title: newTaskTitle.trim(),
      completed: false,
      createdAt: today(),
      date: selectedDate,
    });
    setNewTaskTitle('');
    setShowAddModal(false);
  };

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  // Build calendar grid
  const calendarCells = [];
  for (let i = 0; i < firstDay; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  const selectedTasks = getSelectedTasks();
  const selectedDateFormatted = selectedDate
    ? formatDate(selectedDate)
    : '';

  // Get selected day number for display
  const selectedDay = selectedDate ? parseInt(selectedDate.split('-')[2]) : null;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Lịch công việc</Text>
          <View style={styles.avatarCircle}>
            <Ionicons name="calendar" size={20} color={COLORS.white} />
          </View>
        </View>

        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          {/* Month navigation */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={goToPrevMonth} style={styles.navBtn}>
              <Ionicons name="chevron-back" size={22} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {monthNamesVN[currentMonth]}, {currentYear}
            </Text>
            <TouchableOpacity onPress={goToNextMonth} style={styles.navBtn}>
              <Ionicons name="chevron-forward" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>

          {/* Weekday headers */}
          <View style={styles.weekdayRow}>
            {WEEKDAYS.map((d) => (
              <View key={d} style={styles.weekdayCell}>
                <Text style={styles.weekdayText}>{d}</Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {calendarCells.map((day, index) => {
              if (!day) {
                return <View key={`empty-${index}`} style={styles.emptyCell} />;
              }
              const dayTasks = getDateTasks(day);
              const hasTask = dayTasks.length > 0;
              const allCompleted = hasTask && dayTasks.every((t) => t.completed);
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const isSelected = dateStr === selectedDate;
              const isToday = dateStr === todayISO;

              return (
                <View key={day} style={styles.dayCell}>
                  <CalendarDay
                    day={day}
                    isSelected={isSelected}
                    hasTask={hasTask}
                    allCompleted={allCompleted}
                    isToday={isToday}
                    onPress={handleDayPress}
                  />
                </View>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.legendText}>Hoàn thành</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.danger }]} />
              <Text style={styles.legendText}>Chưa xong</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.primary, opacity: 0 }]} />
              <View style={styles.todayLegend} />
              <Text style={styles.legendText}>Hôm nay</Text>
            </View>
          </View>
        </View>

        {/* Selected Day Tasks */}
        <View style={styles.taskSection}>
          <View style={styles.taskSectionHeader}>
            <View>
              <Text style={styles.taskSectionTitle}>
                Công việc ngày {selectedDay}
              </Text>
              <Text style={styles.taskSectionSub}>
                {selectedDateFormatted} • {selectedTasks.length} việc
              </Text>
            </View>
            <TouchableOpacity
              style={styles.addDateBtn}
              onPress={() => setShowAddModal(true)}
            >
              <Ionicons name="add" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {selectedTasks.length === 0 ? (
            <View style={styles.emptyDay}>
              <Ionicons name="sunny-outline" size={40} color={COLORS.grayBorder} />
              <Text style={styles.emptyDayText}>Ngày này chưa có công việc</Text>
              <Text style={styles.emptyDaySub}>Nhấn + để thêm task cho ngày này</Text>
            </View>
          ) : (
            <View style={styles.taskList}>
              {selectedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            onPress={() => setShowAddModal(false)}
            activeOpacity={1}
          />
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Thêm Task</Text>
            <View style={styles.modalDateBadge}>
              <Ionicons name="calendar-outline" size={14} color={COLORS.primary} />
              <Text style={styles.modalDateText}>{selectedDateFormatted}</Text>
            </View>

            <View style={styles.modalInputWrapper}>
              <TextInput
                style={styles.modalInput}
                placeholder="Nhập tên công việc..."
                placeholderTextColor={COLORS.gray}
                value={newTaskTitle}
                onChangeText={setNewTaskTitle}
                autoFocus
                onSubmitEditing={handleAddTask}
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => { setShowAddModal(false); setNewTaskTitle(''); }}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addBtn, !newTaskTitle.trim() && styles.disabledBtn]}
                onPress={handleAddTask}
                disabled={!newTaskTitle.trim()}
              >
                <Text style={styles.addBtnText}>Thêm Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarCard: {
    backgroundColor: COLORS.white,
    margin: SIZES.padding,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  weekdayRow: { flexDirection: 'row', marginBottom: 8 },
  weekdayCell: { flex: 1, alignItems: 'center' },
  weekdayText: { fontSize: SIZES.xs, ...FONTS.semiBold, color: COLORS.gray },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: { width: '14.28%', alignItems: 'center' },
  emptyCell: { width: '14.28%', height: 46 },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 16,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  todayLegend: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    marginRight: 4,
  },
  legendText: { fontSize: SIZES.xs, color: COLORS.textLight },
  taskSection: {
    marginHorizontal: SIZES.padding,
    marginBottom: 30,
  },
  taskSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  taskSectionTitle: { fontSize: SIZES.lg, ...FONTS.bold, color: COLORS.text },
  taskSectionSub: { fontSize: SIZES.xs, color: COLORS.textLight, marginTop: 2 },
  addDateBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  emptyDay: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
    borderStyle: 'dashed',
  },
  emptyDayText: { fontSize: SIZES.md, color: COLORS.gray, ...FONTS.medium, marginTop: 12 },
  emptyDaySub: { fontSize: SIZES.xs, color: COLORS.textLight, marginTop: 4 },
  taskList: {},
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 28,
    paddingBottom: Platform.OS === 'ios' ? 44 : 28,
  },
  modalHandle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: COLORS.grayBorder,
    alignSelf: 'center', marginBottom: 20,
  },
  modalTitle: { fontSize: SIZES.xxl, ...FONTS.bold, color: COLORS.text, marginBottom: 8 },
  modalDateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 16,
    gap: 4,
  },
  modalDateText: { fontSize: SIZES.sm, color: COLORS.primary, ...FONTS.semiBold },
  modalInputWrapper: {
    backgroundColor: COLORS.grayLight,
    borderRadius: SIZES.radius,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.grayBorder,
    marginBottom: 20,
  },
  modalInput: { paddingVertical: 14, fontSize: SIZES.md, color: COLORS.text },
  modalActions: { flexDirection: 'row', gap: 12 },
  cancelBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 14,
    backgroundColor: COLORS.grayLight, alignItems: 'center',
    borderWidth: 1.5, borderColor: COLORS.grayBorder,
  },
  cancelText: { color: COLORS.textLight, ...FONTS.semiBold },
  addBtn: {
    flex: 2, paddingVertical: 14, borderRadius: 14,
    backgroundColor: COLORS.primary, alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  disabledBtn: { opacity: 0.5 },
  addBtnText: { color: COLORS.white, ...FONTS.semiBold, fontSize: SIZES.md },
});

export default CalendarScreen;
