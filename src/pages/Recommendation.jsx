import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Check } from 'lucide-react';

import Navbar from '../components/Navbar';
import Dialog from '../components/Dialog';
import FileUpload from '../components/FileUpload';

import { recommendationService } from '../services/recommendationService';
import { useAuth } from '../context/AuthContext';



const Recommendation = () => {

    const { state } = useLocation();
    const navigate = useNavigate();

    /* Auth */
    const { user } = useAuth();


    const [loading, setLoading] = useState(false);

    const [soilFile, setSoilFile] = useState(null);

    const [budget, setBudget] = useState("");


    const [dialog, setDialog] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'info'
    });



    useEffect(() => {

        if (!user) {

            setDialog({
                isOpen: true,
                title: 'Not Logged In',
                message: 'Please login first.',
                type: 'error'
            });

            return;
        }


        if (!state?.weatherData || !state?.location) {

            setDialog({
                isOpen: true,
                title: 'Missing Data',
                message: 'Please start from the Dashboard.',
                type: 'error'
            });

        }

    }, [state, user]);



    const handleCloseDialog = () => {

        setDialog({ ...dialog, isOpen: false });

        if (
            dialog.title === 'Missing Data' ||
            dialog.title === 'Not Logged In'
        ) {
            navigate('/dashboard');
        }

    };



    const getRecommendation = async () => {


        if (!user?.id) {

            setDialog({
                isOpen: true,
                title: 'Session Error',
                message: 'Login session expired. Please login again.',
                type: 'error'
            });

            return;
        }


        if (!budget || Number(budget) <= 0) {

            setDialog({
                isOpen: true,
                title: 'Invalid Budget',
                message: 'Please enter a valid budget per acre.',
                type: 'error'
            });

            return;
        }



        setLoading(true);

        try {

            const payload = {

                userId: user.id,

                lat: state.location.lat,
                lon: state.location.lon,

                soilFile: soilFile,

                budgetPerAcre: Number(budget)
            };


            const data = await recommendationService.getRecommendation(payload);

            // ✅ Redirect to details page
            if (data?.rec_id) {

                navigate(`/recommendation/${data.rec_id}`);

            } else {

                throw new Error("Invalid server response");

            }


        } catch (error) {

            setDialog({
                isOpen: true,
                title: 'Recommendation Failed',
                message: error.message || 'Could not fetch recommendation.',
                type: 'error'
            });

        } finally {

            setLoading(false);

        }
    };



    return (

        <div className="min-h-screen bg-gray-50 pb-12">

            <Navbar />


            <Dialog
                isOpen={dialog.isOpen}
                onClose={handleCloseDialog}
                title={dialog.title}
                message={dialog.message}
                type={dialog.type}
            />


            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">


                {/* Back */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                >

                    <ArrowLeft className="w-4 h-4" />

                    Back to Dashboard

                </button>



                <h1 className="text-2xl font-bold text-gray-900 mb-6">
                    New Recommendation
                </h1>



                <div className="space-y-8">


                    {/* Weather */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                        <h2 className="font-semibold text-lg text-gray-900 mb-4">
                            1. Weather Context
                        </h2>

                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">

                            {state?.weatherData ? (

                                <>

                                    <img
                                        src={`https://openweathermap.org/img/wn/${state.weatherData.weather[0].icon}.png`}
                                        alt="weather"
                                        className="w-10 h-10"
                                    />

                                    <div>

                                        <p className="font-bold text-gray-900">
                                            {Math.round(state.weatherData.main.temp)}°C
                                        </p>

                                        <p className="text-sm text-gray-500 capitalized">
                                            {state.weatherData.weather[0].description}
                                        </p>

                                    </div>

                                    <div className="ml-auto text-green-600 flex items-center gap-1">

                                        <Check className="w-5 h-5" />

                                        <span className="text-sm font-medium">
                                            Ready
                                        </span>

                                    </div>

                                </>

                            ) : (

                                <p className="text-red-500">
                                    Weather data missing
                                </p>

                            )}

                        </div>

                    </div>



                    {/* Budget */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                        <h2 className="font-semibold text-lg text-gray-900 mb-4">
                            2. Enter Budget Per Acre (₹)
                        </h2>

                        <input
                            type="number"
                            min="1"
                            placeholder="Example: 35000"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary outline-none"
                        />

                    </div>



                    {/* Soil */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                        <h2 className="font-semibold text-lg text-gray-900 mb-4">
                            3. Upload Soil Health Card (Optional)
                        </h2>

                        <FileUpload onFileSelect={setSoilFile} />

                    </div>



                    {/* Button */}
                    <button
                        onClick={getRecommendation}
                        disabled={loading || !state?.location}
                        className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >

                        {loading ? (

                            <>

                                <Loader2 className="w-5 h-5 animate-spin" />

                                Analyzing...

                            </>

                        ) : (

                            "Generate Recommendation"

                        )}

                    </button>

                </div>

            </main>

        </div>

    );
};



export default Recommendation;
