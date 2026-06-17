import { gql } from "@apollo/client";

export const GET_FORECAST = gql`
  query GetForecast($city: String!) {
    cityForecast(city: $city) {
      city
      country

      rankings {
        activity
        score
        rating
        bestDay

        dailyScores {
          date
          score
        }
      }
    }
  }
`;
