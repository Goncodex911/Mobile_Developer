import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTaskContext } from '../context/TaskContext';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { today, formatDate } from '../utils/dateHelper';

const DashboardScreen = () => {
  const { tasks, currentUser } = useTaskContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const efficiency = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  // Thống kê task hôm nay
  const todayDate = today();
  const todayTasks = tasks.filter((t) => t.date === todayDate);
  const todayCompleted = todayTasks.filter((t) => t.completed).length;
  const todayActive = todayTasks.length - todayCompleted;

  // Thống kê 7 ngày gần đây
  const getLast7DaysStats = () => {
    const stats = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayTasks = tasks.filter((t) => t.date === dateStr);
      const dayCompleted = dayTasks.filter((t) => t.completed).length;
      const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
      stats.push({
        day: dayNames[d.getDay()],
        total: dayTasks.length,
        completed: dayCompleted,
        isToday: i === 0,
      });
    }
    return stats;
  };

  const weekStats = getLast7DaysStats();
  const maxTasks = Math.max(...weekStats.map((s) => s.total), 1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerGreeting}>Xin chào, {currentUser?.fullName?.split(' ').slice(-1)[0]} 👋</Text>
            <Text style={styles.headerTitle}>Thống kê</Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>
              {currentUser?.fullName?.charAt(0) || 'U'}
            </Text>
          </View>
        </View>

        {/* Hiệu suất tổng */}
        <View style={styles.efficiencyCard}>
          <View style={styles.efficiencyLeft}>
            <Text style={styles.efficiencyLabel}>HIỆU SUẤT TỔNG</Text>
            <Text style={styles.efficiencyValue}>{efficiency}%</Text>
            <Text style={styles.efficiencyDesc}>
              {completedTasks}/{totalTasks} task hoàn thành
            </Text>
          </View>
          <View style={styles.efficiencyRight}>
            {/* Circular progress indicator */}
            <View style={styles.circleOuter}>
              <View style={styles.circleInner}>
                <Ionicons name="flash" size={28} color={COLORS.primary} />
              </View>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#EEF2FF' }]}>
            <View style={[styles.statIconBox, { backgroundColor: '#C7D2FE' }]}>
              <Ionicons name="layers-outline" size={22} color="#4F46E5" />
            </View>
            <Text style={[styles.statValue, { color: '#4F46E5' }]}>{totalTasks}</Text>
            <Text style={styles.statLabel}>Tổng task</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#ECFDF5' }]}>
            <View style={[styles.statIconBox, { backgroundColor: '#A7F3D0' }]}>
              <Ionicons name="checkmark-circle-outline" size={22} color="#059669" />
            </View>
            <Text style={[styles.statValue, { color: '#059669' }]}>{completedTasks}</Text>
            <Text style={styles.statLabel}>Hoàn thành</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: '#FFF7ED' }]}>
            <View style={[styles.statIconBox, { backgroundColor: '#FED7AA' }]}>
              <Ionicons name="time-outline" size={22} color="#EA580C" />
            </View>
            <Text style={[styles.statValue, { color: '#EA580C' }]}>{activeTasks}</Text>
            <Text style={styles.statLabel}>Chưa xong</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: COLORS.primaryBg }]}>
            <View style={[styles.statIconBox, { backgroundColor: '#FBCFE8' }]}>
              <Ionicons name="today-outline" size={22} color={COLORS.primary} />
            </View>
            <Text style={[styles.statValue, { color: COLORS.primary }]}>{todayTasks.length}</Text>
            <Text style={styles.statLabel}>Hôm nay</Text>
          </View>
        </View>

        {/* Biểu đồ 7 ngày */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>7 NGÀY GẦN ĐÂY</Text>
          <View style={styles.chartContainer}>
            {weekStats.map((stat, index) => (
              <View key={index} style={styles.barCol}>
                <View style={styles.barWrapper}>
                  {/* Completed bar */}
                  <View
                    style={[
                      styles.bar,
                      styles.barCompleted,
                      { height: Math.max(stat.completed / maxTasks * 100, stat.completed > 0 ? 8 : 0) },
                    ]}
                  />
                  {/* Total bar (remaining) */}
                  <View
                    style={[
                      styles.bar,
                      styles.barTotal,
                      { height: Math.max((stat.total - stat.completed) / maxTasks * 100, (stat.total - stat.completed) > 0 ? 8 : 0) },
                    ]}
                  />
                </View>
                <Text style={[
                  styles.barLabel,
                  stat.isToday && styles.barLabelToday,
                ]}>{stat.day}</Text>
                {stat.total > 0 && (
                  <Text style={styles.barCount}>{stat.completed}/{stat.total}</Text>
                )}
              </View>
            ))}
          </View>
          <View style={styles.chartLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.legendText}>Hoàn thành</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: COLORS.grayBorder }]} />
              <Text style={styles.legendText}>Chưa xong</Text>
            </View>
          </View>
        </View>

        {/* Task hôm nay */}
        <View style={styles.todayCard}>
          <View style={styles.todayHeader}>
            <Ionicons name="sunny" size={20} color={COLORS.warning} />
            <Text style={styles.todayTitle}>Hôm nay — {formatDate(todayDate)}</Text>
          </View>
          <View style={styles.todayStats}>
            <View style={styles.todayStat}>
              <Text style={[styles.todayStatVal, { color: COLORS.success }]}>{todayCompleted}</Text>
              <Text style={styles.todayStatLabel}>Xong</Text>
            </View>
            <View style={styles.todayDivider} />
            <View style={styles.todayStat}>
              <Text style={[styles.todayStatVal, { color: COLORS.warning }]}>{todayActive}</Text>
              <Text style={styles.todayStatLabel}>Còn lại</Text>
            </View>
            <View style={styles.todayDivider} />
            <View style={styles.todayStat}>
              <Text style={[styles.todayStatVal, { color: COLORS.primary }]}>{todayTasks.length}</Text>
              <Text style={styles.todayStatLabel}>Tổng</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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

  /* Efficiency */
  efficiencyCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  efficiencyLeft: { flex: 1 },
  efficiencyLabel: {
    fontSize: 10,
    ...FONTS.semiBold,
    color: COLORS.textLight,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  efficiencyValue: {
    fontSize: 42,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  efficiencyDesc: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    ...FONTS.medium,
    marginTop: 2,
  },
  efficiencyRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: COLORS.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Stats Grid */
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    marginTop: 12,
    gap: 10,
  },
  statCard: {
    width: '47.5%',
    borderRadius: 16,
    padding: 16,
    alignItems: 'flex-start',
  },
  statIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 26,
    ...FONTS.extraBold,
  },
  statLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    ...FONTS.medium,
    marginTop: 2,
  },

  /* Chart */
  chartCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 11,
    ...FONTS.semiBold,
    color: COLORS.textLight,
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 120,
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  bar: {
    width: 20,
    borderRadius: 6,
    marginBottom: 1,
  },
  barCompleted: {
    backgroundColor: COLORS.success,
  },
  barTotal: {
    backgroundColor: COLORS.grayBorder,
  },
  barLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    ...FONTS.medium,
    marginTop: 6,
  },
  barLabelToday: {
    color: COLORS.primary,
    ...FONTS.bold,
  },
  barCount: {
    fontSize: 8,
    color: COLORS.textLight,
    marginTop: 2,
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    ...FONTS.medium,
  },

  /* Today Card */
  todayCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.padding,
    marginTop: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  todayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  todayTitle: {
    fontSize: SIZES.md,
    ...FONTS.bold,
    color: COLORS.text,
  },
  todayStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  todayStat: {
    flex: 1,
    alignItems: 'center',
  },
  todayStatVal: {
    fontSize: 28,
    ...FONTS.extraBold,
  },
  todayStatLabel: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    ...FONTS.medium,
    marginTop: 2,
  },
  todayDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.grayBorder,
  },
});

export default DashboardScreen;
