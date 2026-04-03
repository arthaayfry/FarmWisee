import React, { useState } from 'react';
import { ChevronDown, ChevronUp, History, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import RecommendationCard from './RecommendationCard';



const HistoryCard = ({ history }) => {

    const [expandedId, setExpandedId] = useState(null);

    const navigate = useNavigate();



    if (!history || history.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <History className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No recommendation history yet.</p>
            </div>
        );
    }



    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };



    const handleViewFull = (item) => {

        navigate(`/recommendation/${item.rec_id}`);

    };



    return (

        <div className="space-y-4">

            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">

                <History className="w-5 h-5 text-gray-500" />

                Past Recommendations

            </h3>


            {history.map((item) => (

                <div
                    key={item.rec_id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md"
                >


                    {/* Header */}
                    <div
                        onClick={() => toggleExpand(item.rec_id)}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer bg-gray-50/50"
                    >

                        <div className="flex items-center gap-4">

                            {/* Date */}
                            <div className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">

                                {item.recommendation_date
                                    ? new Date(item.recommendation_date).toLocaleDateString()
                                    : "Invalid Date"
                                }

                            </div>


                            {/* Crop + Income */}
                            <div>

                                <h4 className="font-semibold text-gray-900">
                                    {item.crop_name || "N/A"}
                                </h4>

                                <p className="text-xs text-gray-500">
                                    Est. Income: ₹{item.gross_income_rs || 0}
                                </p>

                            </div>

                        </div>


                        {/* Arrow */}
                        <div className="flex items-center gap-4 text-sm text-gray-500">

                            <span className="hidden sm:inline">
                                Click to view details
                            </span>

                            {expandedId === item.rec_id
                                ? <ChevronUp className="w-4 h-4" />
                                : <ChevronDown className="w-4 h-4" />
                            }

                        </div>

                    </div>



                    {/* Expanded Section */}
                    {expandedId === item.rec_id && (

                        <div className="p-4 border-t border-gray-100 bg-white space-y-4">


                            {/* Recommendation Details */}
                            <RecommendationCard data={item} />


                            {/* View Full Button */}
                            <div className="flex justify-end">

                                <button
                                    onClick={() => handleViewFull(item)}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-green-700 transition"
                                >

                                    <ExternalLink className="w-4 h-4" />

                                    View Entire Recommendation

                                </button>

                            </div>

                        </div>

                    )}

                </div>

            ))}

        </div>

    );
};



export default HistoryCard;
