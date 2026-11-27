import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/tabs';

import { useTheme } from '@/hooks/use-theme';

/**
 * The four main sections of the app as tabs. Each file in this folder is one tab.
 * The screens draw their own headers, so the tab header is hidden.
 */
export default function TabsLayout() {
  const theme = useTheme();
  // Selected tab in the primary colour, the others faint.
  const iconColor = (focused: boolean) => (focused ? theme.primary : theme.textFaint);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textFaint,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={23} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="practices"
        options={{
          title: 'Practices',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'list' : 'list-outline'} size={23} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="knowledge"
        options={{
          title: 'Knowledge',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'book' : 'book-outline'} size={23} color={iconColor(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'time' : 'time-outline'} size={23} color={iconColor(focused)} />
          ),
        }}
      />
    </Tabs>
  );
}
