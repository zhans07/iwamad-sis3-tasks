
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { router } from 'expo-router';
import { useTasks } from '../tasks-context';

export default function NewTaskScreen() {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTasks();

  const handleAddTask = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    addTask(trimmedTitle);
    Keyboard.dismiss();
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create New Task</Text>
      <Text style={styles.description}>
        Add a new task to your list.
      </Text>

      <Text style={styles.label}>Task title</Text>

      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        placeholder="Enter task title..."
        placeholderTextColor="#9CA3AF"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          setError('');
        }}
        maxLength={80}
        returnKeyType="done"
        onSubmitEditing={handleAddTask}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Text style={styles.counter}>{title.length}/80</Text>

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleAddTask}
      >
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>

      <Pressable
        style={styles.cancelButton}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 24,
  },
  description: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginTop: 8,
  },
  counter: {
    textAlign: 'right',
    color: '#9CA3AF',
    marginTop: 8,
    marginBottom: 24,
  },
  addButton: {
    backgroundColor: '#6366F1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
  },
});
