import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const isCompleted = task.completed;

  return (
    <View style={[styles.container, isCompleted ? styles.completedContainer : styles.incompleteContainer]}>
      {/* Left accent bar */}
      <View style={[styles.accentBar, { backgroundColor: isCompleted ? COLORS.success : COLORS.danger }]} />

      {/* Checkbox */}
      <TouchableOpacity
        style={[styles.checkbox, isCompleted ? styles.checkboxCompleted : styles.checkboxIncomplete]}
        onPress={() => onToggle(task.id)}
        activeOpacity={0.7}
      >
        {isCompleted && (
          <Ionicons name="checkmark" size={14} color={COLORS.white} />
        )}
      </TouchableOpacity>

      {/* Content */}
      <View style={styles.content}>
        <Text style={[styles.title, isCompleted && styles.titleCompleted]}>
          {task.title}
        </Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, isCompleted ? styles.statusBadgeCompleted : styles.statusBadgeIncomplete]}>
            <View style={[styles.dot, { backgroundColor: isCompleted ? COLORS.success : COLORS.danger }]} />
            <Text style={[styles.statusText, { color: isCompleted ? COLORS.success : COLORS.danger }]}>
              {isCompleted ? 'Completed' : 'Incomplete'}
            </Text>
          </View>
        </View>
      </View>

      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => onDelete(task.id)}
        activeOpacity={0.7}
      >
        <Ionicons name="trash-outline" size={18} color={COLORS.gray} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    marginBottom: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    paddingVertical: 14,
    paddingRight: 14,
  },
  completedContainer: {
    opacity: 0.85,
  },
  incompleteContainer: {
    opacity: 1,
  },
  accentBar: {
    width: 4,
    height: '100%',
    marginRight: 12,
    borderRadius: 4,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  checkboxIncomplete: {
    borderColor: COLORS.danger,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.md,
    color: COLORS.text,
    ...FONTS.medium,
    marginBottom: 4,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.gray,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusBadgeCompleted: {
    backgroundColor: COLORS.successLight,
  },
  statusBadgeIncomplete: {
    backgroundColor: COLORS.dangerLight,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  statusText: {
    fontSize: SIZES.xs,
    ...FONTS.semiBold,
  },
  deleteBtn: {
    padding: 8,
    backgroundColor: COLORS.grayLight,
    borderRadius: 10,
    marginLeft: 8,
  },
});

export default TaskItem;
