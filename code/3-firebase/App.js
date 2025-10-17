import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100">
      <Text className="text-2xl font-bold text-blue-600">
        Hello, Expo + Tailwind! 👋
      </Text>

      <TouchableOpacity className="mt-5 bg-blue-500 px-4 py-2 rounded-lg">
        <Text className="text-white font-semibold">Press Me</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}
