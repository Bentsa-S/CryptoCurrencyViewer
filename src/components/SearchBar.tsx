import { Ionicons } from "@expo/vector-icons";
import {
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

export function SearchBar({
  value,
  onChangeText,
  placeholder = "Search coin...",
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <View
      className="flex-row items-center rounded-xl px-3 py-2.5 mx-3 my-2 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
    >
      <Ionicons
        name="search-outline"
        size={20}
        color={isDark ? "#9CA3AF" : "#6B7280"}
        style={{ marginRight: 8 }}
      />
      <TextInput
        className="flex-1 text-base text-gray-900 dark:text-gray-100"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText("")}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name="close-circle"
            size={18}
            color={isDark ? "#9CA3AF" : "#6B7280"}
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

