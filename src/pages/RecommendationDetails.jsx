import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

import {
    ArrowLeft,
    Leaf,
    IndianRupee,
    BarChart,
    Calendar,
    CloudSun,
    Droplet,
    Activity
} from 'lucide-react';



const RecommendationDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");



    useEffect(() => {

        const fetchData = async () => {

            try {

                const res = await api.get(`/recommendation/${id}`);

                setData(res.data);

            } catch (err) {

                console.error(err);

                setError("Failed to load recommendation.");

            } finally {

                setLoading(false);

            }
        };

        fetchData();

    }, [id]);



    /* Loading */
    if (loading) {
        return (
            <div className="p-12 text-center text-gray-500">
                Loading recommendation...
            </div>
        );
    }


    /* Error */
    if (error) {
        return (
            <div className="p-12 text-center text-red-500">
                {error}
            </div>
        );
    }


    /* Not Found */
    if (!data) {
        return (
            <div className="p-12 text-center text-gray-500">
                Recommendation not found.
            </div>
        );
    }



    /* Format Date (IST Safe) */
    const formattedDate = data.recommendation_date
        ? new Date(data.recommendation_date + "Z").toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        })
        : "N/A";


    /* Weather */
    const weatherList = data.weather_advisory
        ? data.weather_advisory.split(";").filter(Boolean)
        : [];



    return (

        <div className="min-h-screen bg-gray-100 py-10 px-4">


            <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 space-y-8">


                {/* Header */}
                <div className="flex items-center justify-between">

                    <h1 className="text-3xl font-bold text-gray-900">
                        🌾 Recommendation Report
                    </h1>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 text-sm text-green-700 hover:text-green-900 font-medium"
                    >

                        <ArrowLeft className="w-4 h-4" />

                        Back to Dashboard

                    </button>

                </div>


                <hr />


                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


                    {/* Crop */}
                    <div className="bg-green-50 border border-green-100 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <Leaf className="text-green-600" />

                            <h3 className="font-semibold text-gray-700">
                                Recommended Crop
                            </h3>

                        </div>

                        <p className="text-2xl font-bold text-green-800 capitalize">
                            {data.crop_name || "N/A"}
                        </p>

                    </div>



                    {/* Income */}
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <IndianRupee className="text-blue-600" />

                            <h3 className="font-semibold text-gray-700">
                                Estimated Income
                            </h3>

                        </div>

                        <p className="text-2xl font-bold text-blue-800">
                            ₹{data.gross_income_rs || 0}
                        </p>

                    </div>



                    {/* ROI */}
                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <BarChart className="text-purple-600" />

                            <h3 className="font-semibold text-gray-700">
                                ROI
                            </h3>

                        </div>

                        <p className="text-2xl font-bold text-purple-800">
                            {data.roi_percent || 0} %
                        </p>

                    </div>

                </div>



                {/* Technical Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


                    {/* Fertilizer */}
                    <div className="bg-teal-50 border border-teal-100 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <Droplet className="text-teal-600" />

                            <h3 className="font-semibold text-gray-700">
                                Fertilizer
                            </h3>

                        </div>

                        <p className="text-xl font-bold text-teal-800">
                            {data.fertilizer_advice || "N/A"}
                        </p>

                    </div>



                    {/* Yield */}
                    <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <Activity className="text-yellow-600" />

                            <h3 className="font-semibold text-gray-700">
                                Predicted Yield
                            </h3>

                        </div>

                        <p className="text-xl font-bold text-yellow-800">
                            {data.predicted_yield_kg_per_acre || 0} kg/acre
                        </p>

                    </div>



                    {/* Date */}
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">

                        <div className="flex items-center gap-3 mb-2">

                            <Calendar className="text-gray-600" />

                            <h3 className="font-semibold text-gray-700">
                                Generated On
                            </h3>

                        </div>

                        <p className="text-sm font-medium text-gray-800">
                            {formattedDate}
                        </p>

                    </div>

                </div>



                {/* Budget Breakdown */}
                {data?.cost_breakdown && (

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">

                        <h3 className="font-semibold text-emerald-800 mb-4">
                             Budget Breakdown (Per Acre)
                        </h3>

                        <div className="grid grid-cols-2 gap-y-3 text-sm text-gray-800">

                            <div>Seed</div>
                            <div>₹ {data.cost_breakdown.Seed}</div>

                            <div>Fertilizer</div>
                            <div>₹ {data.cost_breakdown.Fertilizer}</div>

                            <div>Labour</div>
                            <div>₹ {data.cost_breakdown.Labour}</div>

                            <div>Irrigation</div>
                            <div>₹ {data.cost_breakdown.Irrigation}</div>

                            <div>Transport</div>
                            <div>₹ {data.cost_breakdown.Transport}</div>

                            <div>Misc</div>
                            <div>₹ {data.cost_breakdown.Misc}</div>

                            <div className="font-semibold border-t pt-2">
                                Total
                            </div>

                            <div className="font-semibold border-t pt-2">
                                ₹ {data.total_cost_rs}
                            </div>

                        </div>

                    </div>

                )}



                {/* Timeline */}
                <div className="bg-gray-50 rounded-xl p-6 border">

                    <h3 className="font-semibold text-gray-800 mb-3">
                        Crop Timeline
                    </h3>

                    {data.timeline ? (

                        <p className="text-gray-700 leading-relaxed">
                            {data.timeline}
                        </p>

                    ) : (

                        <p className="text-gray-500">
                            Timeline not available.
                        </p>

                    )}

                </div>



                {/* Weather */}
                {weatherList.length > 0 && (

                    <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">

                        <div className="flex items-center gap-2 mb-4">

                            <CloudSun className="text-orange-600" />

                            <h3 className="font-semibold text-orange-800">
                                5-Day Weather Advisory
                            </h3>

                        </div>


                        <ul className="grid md:grid-cols-2 gap-3 text-sm text-orange-900">

                            {weatherList.map((item, index) => (

                                <li
                                    key={index}
                                    className="bg-white/70 px-4 py-2 rounded-lg shadow-sm"
                                >
                                    {item.trim()}
                                </li>

                            ))}

                        </ul>

                    </div>

                )}

            </div>

        </div>

    );
};



export default RecommendationDetails;