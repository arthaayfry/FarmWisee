import React from 'react';
import { Sprout, TrendingUp, Droplet } from 'lucide-react';

const RecommendationCard = ({ data }) => {

    if (!data) return null;



    return (

        <div className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden animate-fade-in-up">


            {/* Header */}
            <div className="bg-primary/10 p-6 border-b border-green-100">

                <div className="flex items-center gap-3 mb-2">

                    <div className="p-2 bg-white rounded-full shadow-sm text-primary">
                        <Sprout className="w-6 h-6" />
                    </div>

                    <div>

                        <p className="text-sm text-primary font-medium uppercase tracking-wide">
                            Recommended Crop
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900">
                            {data.crop_name || "N/A"}
                        </h2>

                    </div>

                </div>

            </div>



            {/* Body */}
            <div className="p-6 grid gap-6">


                <div className="grid grid-cols-2 gap-4">


                    {/* Fertilizer */}
                    <div className="p-4 bg-gray-50 rounded-xl">

                        <div className="flex items-center gap-2 mb-2 text-gray-600">

                            <Droplet className="w-4 h-4 text-blue-500" />

                            <span className="text-sm font-medium">
                                Fertilizer
                            </span>

                        </div>

                        <p className="text-lg font-semibold text-gray-900">

                            {data.fertilizer_advice || "Not Available"}

                        </p>

                    </div>



                    {/* Income */}
                    <div className="p-4 bg-gray-50 rounded-xl">

                        <div className="flex items-center gap-2 mb-2 text-gray-600">

                            <TrendingUp className="w-4 h-4 text-green-600" />

                            <span className="text-sm font-medium">
                                Est. Income
                            </span>

                        </div>

                        <p className="text-lg font-semibold text-gray-900">

                            ₹{data.gross_income_rs || 0}

                        </p>

                    </div>

                </div>



                {/* Yield + ROI */}
                <div className="grid grid-cols-2 gap-4">


                    {/* Yield */}
                    <div className="p-4 bg-gray-50 rounded-xl">

                        <p className="text-sm text-gray-600 mb-1">
                            Predicted Yield
                        </p>

                        <p className="text-lg font-semibold text-gray-900">

                            {data.predicted_yield_kg_per_acre || 0} kg/acre

                        </p>

                    </div>



                    {/* ROI */}
                    <div className="p-4 bg-gray-50 rounded-xl">

                        <p className="text-sm text-gray-600 mb-1">
                            ROI
                        </p>

                        <p className="text-lg font-semibold text-gray-900">

                            {data.roi_percent || 0} %

                        </p>

                    </div>

                </div>



                {/* Date */}
                <div className="text-center text-xs text-gray-400 mt-2">

                    Recommendation Date:{" "}

                    {data.recommendation_date
                        ? new Date(data.recommendation_date).toLocaleDateString()
                        : "Invalid Date"
                    }

                </div>

            </div>

        </div>

    );
};


export default RecommendationCard;
