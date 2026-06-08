import { Text, View } from "react-native";
import { formatUSD } from "./CoinItem";

interface DetailStatsProps {
  coin: any;
}

const formatLargeUSD = (num: number) => {
  if (!num) return "$0.00";
  if (num >= 1.0e12) return "$" + (num / 1.0e12).toFixed(2) + "T";
  if (num >= 1.0e9) return "$" + (num / 1.0e9).toFixed(2) + "B";
  if (num >= 1.0e6) return "$" + (num / 1.0e6).toFixed(2) + "M";
  return "$" + num.toLocaleString("en-US", { maximumFractionDigits: 0 });
};

export function DetailStats({ coin }: DetailStatsProps) {
  return (
    <View className="px-3 mt-4">
      <Text className="text-lg font-bold mb-2 text-gray-900 dark:text-gray-100">
        Market Statistics
      </Text>

      <View className="flex-row flex-wrap justify-between">
        <View className="w-[48%] p-3 rounded-xl mb-2 border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <Text className="text-xs font-semibold mb-1 text-gray-500 dark:text-gray-400">
            Market Cap
          </Text>
          <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
            {formatLargeUSD(coin.market_data?.market_cap?.usd)}
          </Text>
        </View>

        <View className="w-[48%] p-3 rounded-xl mb-2 border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <Text className="text-xs font-semibold mb-1 text-gray-500 dark:text-gray-400">
            Total Volume
          </Text>
          <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
            {formatLargeUSD(coin.market_data?.total_volume?.usd)}
          </Text>
        </View>

        <View className="w-[48%] p-3 rounded-xl mb-2 border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <Text className="text-xs font-semibold mb-1 text-gray-500 dark:text-gray-400">
            24h High
          </Text>
          <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
            {formatUSD(coin.market_data?.high_24h?.usd)}
          </Text>
        </View>

        <View className="w-[48%] p-3 rounded-xl mb-2 border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <Text className="text-xs font-semibold mb-1 text-gray-500 dark:text-gray-400">
            24h Low
          </Text>
          <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
            {formatUSD(coin.market_data?.low_24h?.usd)}
          </Text>
        </View>
      </View>
    </View>
  );
}
