import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const AddTodoForm = ({ onAdd }) => {
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('sedang');

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd({ text, priority, dueDate });
      setText(''); setDueDate(''); setPriority('sedang');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputStack}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          value={text} onChangeText={setText} placeholder='Tugas baru...' placeholderTextColor={colors.subtext}
        />
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border, paddingVertical: 8 }]}
          value={dueDate} onChangeText={setDueDate} placeholder='Tenggat (cth: 15 Maret)' placeholderTextColor={colors.subtext}
        />
        <View style={styles.priorityRow}>
          {['rendah', 'sedang', 'tinggi'].map(p => (
            <TouchableOpacity key={p} onPress={() => setPriority(p)}
              style={[styles.pBtn, { backgroundColor: priority === p ? colors[p] : colors.border }]}>
              <Text style={{ fontSize: 10, color: '#FFF', fontWeight: 'bold' }}>{p.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* TOMBOL TAMBAH (+) */}
      <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} onPress={handleSubmit}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  inputStack: { flex: 1, gap: 6 },
  input: { borderRadius: 8, padding: 12, borderWidth: 1 },
  priorityRow: { flexDirection: 'row', gap: 6 },
  pBtn: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: 4 },
  
  button: { 
    width: 50,                // Lebar tombol
    height: 90,           // Hilangkan tanda komentar (//) di kiri dan ubah angkanya kalau mau tombol lebih tinggi
    borderRadius: 8,          // Atur kelengkungan sudut tombol
    alignItems: 'center',     // Bikin tulisan '+' ke tengah horizontal
    justifyContent: 'center', // Bikin tulisan '+' ke tengah vertikal
  },
  buttonText: { 
    color: '#FFF', 
    fontSize: 28,             // Ukuran tulisan '+'
    fontWeight: 'bold' 
  }
});

export default AddTodoForm;