import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS, SIZES, FONTS } from '../utils/theme';

const CalendarDay = ({ day, isSelected, hasTask, allCompleted, isToday, onPress }) => {
  const getBgColor = () => {
    if (isSelected) return COLORS.primary;
    if (isToday) return COLORS.primaryBg;
    return COLORS.white;
  };

  const getIndicatorColor = () => {
    if (!hasTask) return 'transparent';
    return allCompleted ? COLORS.success : COLORS.danger;
  };

  const getTextColor = () => {
    if (isSelected) return COLORS.white;
    if (isToday) return COLORS.primary;
    return COLORS.text;
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBgColor() },
        isSelected && styles.selectedContainer,
        isToday && !isSelected && styles.todayContainer,
      ]}
      onPress={() => onPress(day)}
      activeOpacity={0.7}
    >
      <Text style={[styles.dayText, { color: getTextColor() }]}>{day}</Text>
      {hasTask && (
        <View style={[styles.indicator, { backgroundColor: getIndicatorColor() }]} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 3,
    position: 'relative',
  },
  selectedContainer: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  todayContainer: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  dayText: {
    fontSize: SIZES.sm,
    ...FONTS.semiBold,
  },
  indicator: {
    position: 'absolute',
    bottom: 4,
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
});

export default CalendarDay;
