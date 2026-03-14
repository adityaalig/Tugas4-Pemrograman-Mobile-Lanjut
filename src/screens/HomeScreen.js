import React, { useMemo, useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { useTodoContext } from '../context/TodoContext';
import { useTheme } from '../context/ThemeContext';
import AddTodoForm from '../components/AddTodoForm';

const HomeScreen = () => {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { todos, addTodo, toggleTodo, deleteTodo, clearDone, reorderTodo } = useTodoContext();
  
  // Filter Bahasa Indonesia
  const [filter, setFilter] = useState('semua');

  const filteredTodos = useMemo(() => {
    if (filter === 'aktif') return todos.filter(t => !t.done);
    if (filter === 'selesai') return todos.filter(t => t.done);
    return todos;
  }, [todos, filter]);

  // Desain tiap item tugas
  const renderItem = ({ item, drag, isActive }) => (
    <ScaleDecorator>
      <TouchableOpacity
        onLongPress={drag} // Tahan untuk geser (Drag & Reorder)
        disabled={isActive}
        style={[styles.todoItem, { backgroundColor: isActive ? colors.border : colors.card, borderColor: colors[item.priority] }]}
      >
        <TouchableOpacity style={[styles.checkbox, item.done && { backgroundColor: colors.primary }]} onPress={() => toggleTodo(item.id)}>
          {item.done && <Text style={{ color: '#FFF', fontSize: 12 }}>✓</Text>}
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[{ color: colors.text, fontSize: 16 }, item.done && { textDecorationLine: 'line-through', color: colors.subtext }]}>{item.text}</Text>
          <Text style={{ color: colors.subtext, fontSize: 12 }}>⏳ {item.dueDate}</Text>
        </View>
        <TouchableOpacity onPress={() => deleteTodo(item.id)}>
          <Text style={{ color: colors.danger, fontWeight: 'bold', fontSize: 16 }}>X</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </ScaleDecorator>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Tugas Saya</Text>
            <TouchableOpacity onPress={toggleTheme} style={{ padding: 8, backgroundColor: colors.card, borderRadius: 8 }}>
              <Text>{isDarkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>

          {/* Form Tambah Tugas */}
          <AddTodoForm onAdd={addTodo} />

          {/* Tombol Filter (Semua, Aktif, Selesai) */}
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
            {['semua', 'aktif', 'selesai'].map(f => (
              <TouchableOpacity key={f} onPress={() => setFilter(f)} style={{ padding: 8, backgroundColor: filter === f ? colors.primary : colors.card, borderRadius: 8 }}>
                <Text style={{ color: filter === f ? '#FFF' : colors.text }}>{f.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* List Tugas yang bisa di-drag */}
          <DraggableFlatList
            data={filteredTodos}
            onDragEnd={({ data }) => reorderTodo(data)}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
          
          {/* Tombol Hapus: Hanya muncul jika ada tugas yang selesai */}
          {todos.some(t => t.done) && (
            <TouchableOpacity onPress={clearDone} style={{ marginTop: 16, backgroundColor: colors.card, borderRadius: 8 }}>
              <Text style={{ color: colors.danger, textAlign: 'center', padding: 12, fontWeight: 'bold' }}>Hapus Semua yang Selesai</Text>
            </TouchableOpacity>
          )}

        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold' },
  todoItem: { flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 8, borderRadius: 12, borderLeftWidth: 4, elevation: 1 },
  checkbox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#38BDF8', alignItems: 'center', justifyContent: 'center', marginRight: 12 }
});

export default HomeScreen;