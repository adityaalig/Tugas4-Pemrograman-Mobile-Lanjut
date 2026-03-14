// src/components/TodoList.js
import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, activeFilter }) => {
  return (
    <FlatList
      data={todos}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TodoItem
          todo={item}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      )}
      ListEmptyComponent={() => (
        <Text style={styles.emptyText}>
          Tidak ada todo {activeFilter !== 'all' ? `dengan filter '${activeFilter}'` : ''}
        </Text>
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  emptyText: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 60,
    fontSize: 16,
  },
});

export default TodoList;