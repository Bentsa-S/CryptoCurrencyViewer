import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  ActivityIndicator, 
  SafeAreaView
} from 'react-native';
import { useCoinDetails } from '../../hooks/useCoinDetails';
import { useFavorites } from '../../hooks/useFavorites';
import { ErrorMessage } from '../../components/ErrorMessage';
import { DetailHeader } from '../../components/DetailHeader';
import { FavoriteButton } from '../../components/FavoriteButton';
import { DetailStats } from '../../components/DetailStats';
import { DetailDescription } from '../../components/DetailDescription';

export default function CoinDetailsScreen() {
  const { coin, loading, error, loadDetails } = useCoinDetails();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) {
    return (
      <View style={{ flex: 1 }} className="justify-center items-center bg-gray-50 dark:bg-gray-900">
        <ActivityIndicator size="large" color="#6366F1" />
        <Text className="mt-3 text-sm font-medium text-gray-500 dark:text-gray-400">
          Loading details...
        </Text>
      </View>
    );
  }

  if (error || !coin) {
    return (
      <SafeAreaView style={{ flex: 1 }} className="bg-gray-50 dark:bg-gray-900">
        <ErrorMessage message={error || 'Coin not found'} onRetry={loadDetails} />
      </SafeAreaView>
    );
  }

  const isFav = isFavorite(coin.id);
  const isPositive = (coin.market_data?.price_change_percentage_24h ?? 0) >= 0;
  const trendColor = isPositive ? 'text-green-500' : 'text-red-500';
  const trendIcon = isPositive ? 'trending-up-outline' : 'trending-down-outline';

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-gray-50 dark:bg-gray-900">
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 20, flexGrow: 1 }}>
        <DetailHeader 
          coin={coin} 
          isPositive={isPositive} 
          trendIcon={trendIcon} 
          trendColor={trendColor} 
        />
        
        <FavoriteButton 
          isFav={isFav} 
          onPress={() => toggleFavorite(coin.id)} 
        />
        
        <DetailStats coin={coin} />
        
        <DetailDescription 
          coinName={coin.name} 
          descriptionText={coin.description?.en} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

