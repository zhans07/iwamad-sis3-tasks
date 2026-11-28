
import { Stack } from 'expo-router';
import { TasksProvider } from '../tasks-context';

export default function RootLayout() {
  return (
    <TasksProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTintColor: '#1F2937',
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerBackTitle: 'Back',
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: 'My Tasks' }}
        />
        <Stack.Screen
          name="new-task"
          options={{ title: 'New Task' }}
        />
        <Stack.Screen
          name="tasks/[id]"
          options={{ title: 'Task Details' }}
        />
      </Stack>
    </TasksProvider>
  );
}
