import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import axios from 'axios';

import Navbar from '../components/Navbar';
import WeatherCard from '../components/WeatherCard';
import HistoryCard from '../components/HistoryCard';
import Dialog from '../components/Dialog';

import { weatherService } from '../services/weatherService';
import { recommendationService } from '../services/recommendationService';
// import ImpactComparison from "../components/ImpactComparison"; // ❌ Disabled

import { useAuth } from '../context/AuthContext';

/* Leaflet */
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';


/* Fix Leaflet marker icon */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});



const Dashboard = () => {

    const { user } = useAuth();

    const [location, setLocation] = useState(null);
    const [locationName, setLocationName] = useState("Locating...");
    const [weatherData, setWeatherData] = useState(null);

    const [dialog, setDialog] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'info'
    });

    const [history, setHistory] = useState([]);

    const navigate = useNavigate();



    /* Load Location + Weather */
    useEffect(() => {

        if (navigator.geolocation) {

            navigator.geolocation.getCurrentPosition(

                (position) => {

                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    setLocation({ lat, lon });

                    fetchLocationName(lat, lon);
                    fetchWeather(lat, lon);
                },

                () => {
                    setDialog({
                        isOpen: true,
                        title: 'Location Error',
                        message: 'Please allow location access.',
                        type: 'error'
                    });

                    setLocationName("Location denied");
                }

            );

        } else {

            setDialog({
                isOpen: true,
                title: 'Error',
                message: 'Geolocation not supported.',
                type: 'error'
            });

        }

    }, []);




    /* Load History From Backend */
    useEffect(() => {

        if (user) {

            recommendationService
                .getHistory(user.id)
                .then(data => setHistory(data))
                .catch(() => setHistory([]));

        }

    }, [user]);




    /* Get Place Name */
    const fetchLocationName = async (lat, lon) => {

        try {

            const response = await axios.get(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
            );

            const address = response.data.address;

            const city =
                address.city ||
                address.town ||
                address.village ||
                "";

            const state = address.state || "";
            const country = address.country || "";

            setLocationName(`${city}, ${state}, ${country}`);

        } catch {

            setLocationName("Unknown Location");

        }
    };




    /* Get Weather */
    const fetchWeather = async (lat, lon) => {

        try {

            const data = await weatherService.getCurrentWeather(lat, lon);

            setWeatherData(data);

        } catch (error) {

            setDialog({
                isOpen: true,
                title: 'Weather Error',
                message: error.message,
                type: 'error'
            });

        }
    };




    /* Recommendation Button */
    const handleRecommendClick = () => {

        if (!weatherData) {

            setDialog({
                isOpen: true,
                title: 'Wait',
                message: 'Weather is loading.',
                type: 'info'
            });

            return;
        }

        navigate('/recommendation', {
            state: { weatherData, location }
        });

    };




    return (

        <div className="min-h-screen bg-gray-50 pb-12">

            <Navbar />

            <Dialog
                isOpen={dialog.isOpen}
                onClose={() =>
                    setDialog({ ...dialog, isOpen: false })
                }
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
            />



            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">


                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-900">
                            Dashboard
                        </h1>

                        <div className="flex items-center gap-2 text-gray-600 mt-1">

                            <MapPin className="w-4 h-4 text-primary" />

                            <span>{locationName}</span>

                        </div>

                    </div>

                    <div className="hidden md:block text-sm text-gray-400">

                        {new Date().toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}

                    </div>

                </div>




                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column */}
                    <div className="lg:col-span-1 space-y-6">


                        {/* Weather */}
                        <WeatherCard
                            weatherData={weatherData}
                            location={location}
                        />



                        {/* Map */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 overflow-hidden h-64">

                            {location ? (

                                <MapContainer
                                    center={[location.lat, location.lon]}
                                    zoom={15}
                                    style={{
                                        height: "100%",
                                        width: "100%",
                                        borderRadius: "0.5rem"
                                    }}
                                >

                                    <TileLayer
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        attribution="&copy; OpenStreetMap"
                                    />

                                    <Marker
                                        position={[
                                            location.lat,
                                            location.lon
                                        ]}
                                    >
                                        <Popup>
                                            You are here!
                                        </Popup>
                                    </Marker>

                                </MapContainer>

                            ) : (

                                <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                                    Loading Map...
                                </div>

                            )}

                        </div>

                    </div>




                    {/* Right Column */}
                    <div className="lg:col-span-2 space-y-8">


                        {/* Main Action */}
                        <div className="bg-white rounded-xl shadow-lg border border-green-100 p-8 text-center relative overflow-hidden">

                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600" />

                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Get Your Farm Recommendation
                            </h2>

                            <p className="text-gray-500 mb-8 max-w-md mx-auto">
                                Use AI to get crop and fertilizer advice.
                            </p>


                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                                <button
                                    onClick={handleRecommendClick}
                                    className="group relative w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                                >

                                    Get Complete Recommendation

                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />

                                </button>

                            </div>

                        </div>

                        {/* ❌ Impact Comparison Disabled */}
                        {/* <ImpactComparison /> */}

                        {/* History */}
                        <HistoryCard history={history} />


                    </div>

                </div>

            </main>

        </div>

    );
};



export default Dashboard;