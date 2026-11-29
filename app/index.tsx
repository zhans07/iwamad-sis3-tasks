
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Animated,
  PanResponder,
} from 'react-native';
import { useRef } from 'react';
import { router } from 'expo-router';
import { useTasks, Task } from '../tasks-context';

type TaskRowProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function TaskRow({ task, onToggle, onDelete }: TaskRowProps) {
  const pan = useRef(new Animated.ValueXY()).current;
  const isSwiping = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderGrant: () => {
        isSwiping.current = true;
      },

      onPanResponderMove: (_, gesture) => {
        if (gesture.dx < 0) {
          pan.setValue({
            x: Math.max(gesture.dx, -150),
            y: 0,
          });
        }
      },

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -100) {
          Animated.timing(pan, {
            toValue: { x: -400, y: 0 },
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            onDelete(task.id);
          });
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }

        setTimeout(() => {
          isSwiping.current = false;
        }, 250);
      },

      onPanResponderTerminate: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();

        setTimeout(() => {
          isSwiping.current = false;
        }, 250);
      },
    })
  ).current;

  return (
    <View style={styles.swipeContainer}>
      <View style={styles.deleteBackground}>
        <Text style={styles.deleteBackgroundText}>Delete</Text>
      </View>

      <Animated.View
        style={[
          styles.taskCard,
          { transform: [{ translateX: pan.x }] },
        ]}
        {...panResponder.panHandlers}
      >
        <Pressable
          style={({ pressed }) => [
            styles.taskInfo,
            pressed && styles.itemPressed,
          ]}
          onPress={() => {
            if (!isSwiping.current) {
              onToggle(task.id);
            }
          }}
        >
          <Text style={styles.checkbox}>
            {task.completed ? '✓' : '○'}
          </Text>

          <Text
            style={[
              styles.taskTitle,
              task.completed && styles.completedTask,
            ]}
          >
            {task.title}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.detailsLink,
            pressed && styles.itemPressed,
          ]}
          onPress={() => router.push(`/tasks/${task.id}`)}
        >
          <Text style={styles.detailsText}>Details</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

export default function HomeScreen() {
  const { tasks, toggleTask, deleteTask } = useTasks();

  const remainingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <Text style={styles.subtitle}>
        You have {remainingTasks} tasks left
      </Text>

      <Text style={styles.hint}>
        Swipe left on a task to delete it
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks yet. Add your first task!
          </Text>
        }
      />

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.push('/new-task')}
      >
        <Text style={styles.addButtonText}>+ Add New Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 20,
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 8,
  },
  hint: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  list: {
    gap: 12,
    paddingBottom: 20,
  },
  swipeContainer: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 14,
  },
  deleteBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 22,
  },
  deleteBackgroundText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 60,
  },
  taskInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 44,
  },
  itemPressed: {
    opacity: 0.65,
  },
  checkbox: {
    fontSize: 22,
    color: '#6366F1',
  },
  taskTitle: {
    fontSize: 16,
    color: '#1F2937',
    flexShrink: 1,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  detailsLink: {
    minHeight: 44,
    minWidth: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  detailsText: {
    color: '#6366F1',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#6366F1',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginBottom: 10,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
});
