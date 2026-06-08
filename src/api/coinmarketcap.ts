import axios from "axios";

const BASE_URL = process.env.EXPO_PUBLIC_COINGECKO_BASE_URL || "https://api.coingecko.com/api/v3";
const API_KEY = process.env.EXPO_PUBLIC_COINGECKO_API_KEY || "";

export async function fetchCoins(): Promise<any[]> {
  try {
    const url = `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false${API_KEY ? `&x_cg_demo_api_key=${API_KEY}` : ""}`;
    const response = await axios.get(url, {
      headers: {
        Accept: "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch CoinGecko data:", error);
    return [];
  }
}

export async function fetchCoinDetails(id: string): Promise<any> {
  try {
    const url = `${BASE_URL}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
    const response = await axios.get(url, {
      headers: { Accept: "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch CoinGecko details:", error);
    throw error;
  }
}
