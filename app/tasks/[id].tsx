
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  Platform,
} from 'react-native';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import { useTasks } from '../../tasks-context';

export function generateStaticParams() {
  return [{ id: '1' }];
}

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();

  const taskId = Number(id);
  const task = tasks.find((item) => Number(item.id) === taskId);

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Are you sure you want to delete this task?'
      );

      if (confirmed) {
        deleteTask(id);
        router.replace('/');
      }
      return;
    }

    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteTask(id);
            router.replace('/');
          },
        },
      ]
    );
  };

  if (!task || !Number.isFinite(taskId)) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Task Not Found' }} />

        <Text style={styles.heading}>Task not found</Text>

        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <Text style={styles.label}>TASK DETAILS</Text>

      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status:</Text>

          <Text
            style={[
              styles.status,
              task.completed ? styles.completed : styles.pending,
            ]}
          >
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleDelete}
      >
        <Text style={styles.buttonText}>Delete Task</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.backText}>Back to Tasks</Text>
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
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#6366F1',
    letterSpacing: 1,
    marginTop: 24,
    marginBottom: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 24,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusLabel: {
    fontSize: 15,
    color: '#6B7280',
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
  },
  completed: {
    color: '#16A34A',
  },
  pending: {
    color: '#D97706',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 28,
    minHeight: 44,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  backButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    minHeight: 44,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backText: {
    color: '#6366F1',
    fontSize: 16,
    fontWeight: '600',
  },
});
