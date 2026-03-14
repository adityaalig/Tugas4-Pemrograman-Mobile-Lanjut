import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <TouchableOpacity
        style={[styles.checkbox, todo.done && { backgroundColor: colors.primary, borderColor: colors.primary }]}
        onPress={() => onToggle(todo.id)}
      >
        {todo.done && <Text style={{ color: '#FFF' }}>✓</Text>}
      </TouchableOpacity>

      <Text style={[styles.text, { color: colors.text }, todo.done && { textDecorationLine: 'line-through', color: colors.subtext }]}>
        {todo.text}
      </Text>

      <TouchableOpacity onPress={() => onDelete(todo.id)}>
        <Text style={{ color: colors.danger, fontWeight: 'bold' }}>X</Text>
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 8, borderRadius: 12, elevation: 2 },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#38BDF8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  text: { flex: 1, fontSize: 16 },
});

export default TodoItem;