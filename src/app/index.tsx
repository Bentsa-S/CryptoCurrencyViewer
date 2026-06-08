import { useNavigation, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { fetchCoins } from "../api/coinmarketcap";
import { CoinItem } from "../components/CoinItem";
import { ErrorMessage } from "../components/ErrorMessage";
import { SearchBar } from "../components/SearchBar";
import { useFavorites } from "../hooks/useFavorites";

export default function HomeScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const [coins, setCoins] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const { favorites, refreshFavorites } = useFavorites();

  const loadCoins = useCallback(async (isARefresh = false) => {
    if (!isARefresh) setLoading(true);
    setError(null);
    try {
      const data = await fetchCoins();
      setCoins(data);
    } catch (err: any) {
      setError(err?.message || "Failed to load cryptocurrency rates.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCoins();
  }, [loadCoins]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      refreshFavorites();
    });
    return unsubscribe;
  }, [navigation, refreshFavorites]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadCoins(true);
    refreshFavorites();
  }, [loadCoins, refreshFavorites]);

  const filteredCoins = coins.filter((coin) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
    );
  });

  const handleCoinPress = (coinId: string) => {
    router.push({
      pathname: "/details/[id]",
      params: { id: coinId },
    });
  };

  if (loading) {
    return (
      <View
        style={{ flex: 1 }}
        className="justify-center items-center bg-gray-50 dark:bg-gray-900"
      >
        <ActivityIndicator
          size="large"
          color={isDark ? "#6366F1" : "#4F46E5"}
        />
        <Text className="mt-3 text-sm font-medium text-gray-500 dark:text-gray-400">
          Loading live cryptocurrency data...
        </Text>
      </View>
    );
  }

  if (error && coins.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1 }} className="bg-gray-50 dark:bg-gray-900">
        <ErrorMessage message={error} onRetry={() => loadCoins()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-gray-50 dark:bg-gray-900">
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingVertical: 8, flexGrow: 1 }}
        data={filteredCoins}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoinItem
            coin={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() => handleCoinPress(item.id)}
          />
        )}
        refreshing={refreshing}
        onRefresh={onRefresh}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={isDark ? "#6366F1" : "#4F46E5"}
            colors={[isDark ? "#6366F1" : "#4F46E5"]}
          />
        }
        ListEmptyComponent={
          <View className="p-5 items-center">
            <Text className="text-base text-center text-gray-500 dark:text-gray-400">
              No matching coins found for "{searchQuery}"
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
