import { ApolloProvider, client } from "./graphql/client";

import CitySearch from "./components/CitySearch";

import ActivityCard from "./components/ActivityCard";

import DailyScoreChart from "./components/DailyScoreChart";

import { useCityForecast } from "./hooks/useCityForecast";

function Content() {
  const {
    search,

    loading,

    error,

    result,
  } = useCityForecast();

  return (
    <div
      style={{
        padding: 32,
      }}
    >
      <h1>Weather Activity Ranker</h1>

      <CitySearch
        onSearch={(city) =>
          search({
            variables: {
              city,
            },
          })
        }
      />

      {loading && "Loading..."}

      {error && "Error loading"}

      {result && (
        <>
          <h2>
            {result.city}, {result.country}
          </h2>

          {result.rankings.map((activity: any) => (
            <div key={activity.activity}>
              <ActivityCard activity={activity} />

              <DailyScoreChart data={activity.dailyScores} />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ApolloProvider client={client}>
      <Content />
    </ApolloProvider>
  );
}
