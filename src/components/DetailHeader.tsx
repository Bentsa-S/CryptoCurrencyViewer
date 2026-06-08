import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Text, View } from "react-native";
import { formatPercentage, formatUSD } from "./CoinItem";

interface DetailHeaderProps {
  coin: any;
  isPositive: boolean;
  trendIcon: any;
  trendColor: string;
}

export function DetailHeader({
  coin,
  isPositive,
  trendIcon,
  trendColor,
}: DetailHeaderProps) {
  return (
    <View className="items-center py-4 px-3">
      <Image
        source={{ uri: coin.image?.large }}
        style={{ width: 80, height: 80, marginBottom: 8 }}
        contentFit="contain"
        transition={300}
      />
      <Text className="text-2xl font-extrabold text-center text-gray-900 dark:text-gray-100">
        {coin.name}
      </Text>
      <View className="flex-row items-center mt-1 mb-3 gap-2">
        <Text className="text-sm font-bold text-indigo-500 uppercase tracking-wide">
          {coin.symbol.toUpperCase()}
        </Text>
        <View className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <Text className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Rank #{coin.market_cap_rank}
          </Text>
        </View>
      </View>

      <Text className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        {formatUSD(coin.market_data?.current_price?.usd)}
      </Text>

      <View
        className={`flex-row items-center px-3 py-1.5 rounded-full mt-2 ${isPositive ? "bg-green-100 dark:bg-green-950/30" : "bg-red-100 dark:bg-red-950/30"}`}
      >
        <Ionicons
          name={trendIcon}
          size={14}
          color={isPositive ? "#10B981" : "#EF4444"}
          style={{ marginRight: 4 }}
        />
        <Text className={`text-sm font-bold ${trendColor}`}>
          {formatPercentage(coin.market_data?.price_change_percentage_24h)}{" "}
          (24h)
        </Text>
      </View>
    </View>
  );
}
