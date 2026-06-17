import { useState } from "react";

type Props = {
  onSearch: (city: string) => void;
};

export default function CitySearch({ onSearch }: Props) {
  const [city, setCity] = useState("");

  return (
    <div>
      <input
        value={city}
        placeholder="Search city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => onSearch(city)}>Search</button>
    </div>
  );
}
