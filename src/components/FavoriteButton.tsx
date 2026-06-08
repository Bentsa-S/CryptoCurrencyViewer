import React from "react";
import { TouchableOpacity, Text, useColorScheme } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface FavoriteButtonProps {
  isFav: boolean;
  onPress: () => void;
}

export function FavoriteButton({ isFav, onPress }: FavoriteButtonProps) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <TouchableOpacity
      className={`flex-row items-center justify-center mx-3 my-2 py-3 rounded-xl border ${isFav ? 'bg-yellow-400 border-yellow-400' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'}`}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons 
        name={isFav ? "star" : "star-outline"} 
        size={20} 
        color={isFav ? "#000000" : (isDark ? '#E5E7EB' : '#111827')} 
        style={{ marginRight: 8 }}
      />
      <Text className={`text-base font-bold ${isFav ? 'text-black' : 'text-gray-900 dark:text-gray-100'}`}>
        {isFav ? 'Added to Favorites' : 'Add to Favorites'}
      </Text>
    </TouchableOpacity>
  );
}
