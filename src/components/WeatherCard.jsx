import React, { useState } from 'react';
import { Cloud, Droplets, Wind, Calendar } from 'lucide-react';
import { weatherService } from '../services/weatherService';

const WeatherCard = ({ weatherData, location, onForecastLoad }) => {

    const [forecast, setForecast] = useState(null);
    const [loadingForecast, setLoadingForecast] = useState(false);
    const [error, setError] = useState(null);


    // =============================
    // Fetch Forecast
    // =============================
    const fetchForecast = async () => {

        if (!location) return;

        setLoadingForecast(true);
        setError(null);

        try {

            const data = await weatherService.getForecast(
                location.lat,
                location.lon
            );

            setForecast(data);

            if (onForecastLoad) onForecastLoad(data);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoadingForecast(false);

        }
    };


    if (!weatherData) return null;


    return (

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">


            {/* ================= Header ================= */}
            <div className="flex justify-between items-start mb-6">

                <div>

                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Cloud className="w-6 h-6 text-primary" />
                        Current Weather
                    </h2>

                    <p className="text-gray-500 mt-1">
                        {weatherData.name}
                    </p>

                </div>


                <div className="text-right">

                    <p className="text-3xl font-bold text-gray-900">
                        {Math.round(weatherData.main.temp)}°C
                    </p>

                    <p className="text-sm text-gray-500 capitalize">
                        {weatherData.weather[0].description}
                    </p>

                </div>

            </div>


            {/* ================= Stats ================= */}
            <div className="grid grid-cols-2 gap-4 mb-6">


                {/* Humidity */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">

                    <Droplets className="w-5 h-5 text-blue-500" />

                    <div>

                        <p className="text-xs text-gray-500">Humidity</p>

                        <p className="font-semibold text-gray-900">
                            {weatherData.main.humidity}%
                        </p>

                    </div>

                </div>


                {/* Wind */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">

                    <Wind className="w-5 h-5 text-gray-500" />

                    <div>

                        <p className="text-xs text-gray-500">Wind</p>

                        <p className="font-semibold text-gray-900">
                            {weatherData.wind.speed} m/s
                        </p>

                    </div>

                </div>

            </div>


            {/* ================= Forecast Button ================= */}
            {!forecast && (

                <button
                    onClick={fetchForecast}
                    disabled={loadingForecast}
                    className="w-full py-2 flex items-center justify-center gap-2 text-primary border border-primary rounded-lg hover:bg-green-50 transition-colors disabled:opacity-50"
                >
                    {loadingForecast
                        ? 'Loading...'
                        : 'Get 5-Day Forecast'
                    }
                </button>

            )}


            {/* ================= Error ================= */}
            {error && (

                <p className="text-red-500 text-sm mt-2 text-center">
                    {error}
                </p>

            )}


            {/* ================= Forecast ================= */}
            {forecast && (

                <div className="mt-6 border-t pt-4">

                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        5-Day Forecast
                    </h3>


                    <div className="grid grid-cols-5 gap-2">

                        {forecast.map((day) => (

                            <div
                                key={day.dt}
                                className="text-center p-2 rounded-lg hover:bg-gray-50 transition-colors"
                            >


                                {/* Day */}
                                <p className="text-xs text-gray-500 mb-1">

                                    {new Date(day.dt * 1000).toLocaleDateString(
                                        'en-US',
                                        { weekday: 'short' }
                                    )}

                                </p>


                                {/* Icon */}
                                <div className="flex justify-center mb-1">

                                    <img
                                        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                                        alt={day.weather[0].main}
                                        className="w-8 h-8"
                                    />

                                </div>


                                {/* Max / Min (Corrected) */}
                                <p className="text-sm font-bold text-gray-900">

                                    {Math.round(day.temp_max)}° /
                                    <span className="text-gray-400 font-medium">
                                        {' '}
                                        {Math.round(day.temp_min)}°
                                    </span>

                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            )}

        </div>
    );
};

export default WeatherCard;