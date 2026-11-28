export type City = {
  cityId: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  rank: number;
  population: number;
  populationAsOfYear: number;
};

export type CityCatalogue = {
  source: string;
  snapshotRetrievedAt: string;
  cities: City[];
};

export type DailyForecast = {
  date: string;
  minimumTemperatureCelsius: number;
  maximumTemperatureCelsius: number;
  summary: string;
  weatherCode: number;
  windSpeedMetersPerSecond: number;
};

export type RainForecastDay = {
  date: string;
  probability: number;
};

export type WeatherForecast = {
  requestedCityId: string;
  cityId: string;
  city: string;
  country: string;
  timezone: string;
  source: string;
  fetchedAt: string;
  stale: boolean;
  forecast: DailyForecast[];
  rainForecast?: RainForecastDay[];
};
