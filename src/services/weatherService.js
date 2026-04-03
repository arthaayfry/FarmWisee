import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {

    // =============================
    // Get Current Weather
    // =============================
    getCurrentWeather: async (lat, lon) => {

        if (!API_KEY) {
            throw new Error("Weather API Key is missing. Please check your .env file.");
        }

        try {

            const response = await axios.get(`${BASE_URL}/weather`, {
                params: {
                    lat,
                    lon,
                    appid: API_KEY,
                    units: 'metric',
                },
            });

            return response.data;

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                "Failed to fetch weather data."
            );

        }
    },


    // =============================
    // Get 5-Day Forecast (Improved)
    // =============================
    getForecast: async (lat, lon) => {

        if (!API_KEY) {
            throw new Error("Weather API Key is missing.");
        }

        try {

            const response = await axios.get(`${BASE_URL}/forecast`, {
                params: {
                    lat,
                    lon,
                    appid: API_KEY,
                    units: 'metric',
                },
            });

            return weatherService.processForecast(
                response.data.list
            );

        } catch (error) {

            throw new Error(
                error.response?.data?.message ||
                "Failed to fetch forecast data."
            );

        }
    },


    // =============================
    // Process Forecast (Daily Min/Max)
    // =============================
    processForecast: (list) => {

        const daily = {};

        list.forEach(item => {

            const date = item.dt_txt.split(' ')[0];

            // First entry of the day
            if (!daily[date]) {

                daily[date] = {
                    dt: item.dt,
                    temp_min: item.main.temp_min,
                    temp_max: item.main.temp_max,
                    weather: item.weather
                };

            }

            // Update min/max
            else {

                daily[date].temp_min = Math.min(
                    daily[date].temp_min,
                    item.main.temp_min
                );

                daily[date].temp_max = Math.max(
                    daily[date].temp_max,
                    item.main.temp_max
                );

            }

        });

        // Return first 5 days only
        return Object.values(daily).slice(0, 5);
    }

};