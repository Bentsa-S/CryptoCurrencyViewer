import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";

interface CoinItemProps {
  coin: any;
  isFavorite: boolean;
  onPress: () => void;
}

export const formatUSD = (price: number | null | undefined) => {
  if (price === null || price === undefined) return "--";
  if (price === 0) return "$0.00";
  if (price < 0.01) {
    return (
      "$" +
      price.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 7,
      })
    );
  }
  if (price < 1) {
    return (
      "$" +
      price.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
      })
    );
  }
  return (
    "$" +
    price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
};

export const formatPercentage = (percent: number | null | undefined) => {
  if (percent === null || percent === undefined) return "--";
  const sign = percent >= 0 ? "+" : "";
  return `${sign}${percent.toFixed(2)}%`;
};

export function CoinItem({ coin, isFavorite, onPress }: CoinItemProps) {
  const isPositive = coin.price_change_percentage_24h >= 0;
  const trendColor = isPositive ? "text-green-500" : "text-red-500";
  const trendIcon = isPositive
    ? "trending-up-outline"
    : "trending-down-outline";

  return (
    <TouchableOpacity
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl flex-row items-center p-3 mx-3 my-1.5"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: coin.image }}
        style={{ width: 40, height: 40, marginRight: 12 }}
        contentFit="contain"
        transition={300}
      />
      <View className="flex-1 mr-4">
        <View className="flex-row items-center justify-between">
          <Text
            className="text-base font-semibold text-gray-900 dark:text-gray-100"
            numberOfLines={1}
          >
            {coin.name}
          </Text>
          {isFavorite && (
            <Ionicons
              name="star"
              size={14}
              color="#FFD700"
              style={{ marginLeft: 4 }}
            />
          )}
        </View>
        <Text className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          {coin.symbol.toUpperCase()}
        </Text>
      </View>
      <View className="items-end">
        <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
          {formatUSD(coin.current_price)}
        </Text>
        <View className="flex-row items-center mt-1">
          <Ionicons
            name={trendIcon}
            size={12}
            color={isPositive ? "#10B981" : "#EF4444"}
          />
          <Text className={`text-sm font-semibold ml-1 ${trendColor}`}>
            {formatPercentage(coin.price_change_percentage_24h)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
