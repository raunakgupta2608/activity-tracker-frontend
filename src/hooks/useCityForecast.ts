import { useLazyQuery } from "@apollo/client/react";
import { GET_FORECAST } from "../graphql/queries";

type ForecastData = {
  cityForecast: {
    city: string;
    country: string;
    rankings: Array<{
      activity: string;
      score: number;
      rating: string;
      bestDay: string;
      dailyScores: Array<{ date: string; score: number }>;
    }>;
  };
};

type ForecastVars = {
  city: string;
};

export function useCityForecast() {
  const [search, { loading, error, data }] = useLazyQuery<ForecastData, ForecastVars>(GET_FORECAST);

  return {
    search,
    loading,
    error,
    result: data?.cityForecast,
  };
}
