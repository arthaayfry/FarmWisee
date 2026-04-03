import React from 'react';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

const Dialog = ({ isOpen, onClose, title, message, type = 'info' }) => {
    if (!isOpen) return null;

    const getIcon = () => {
        switch (type) {
            case 'error': return <AlertCircle className="w-6 h-6 text-red-600" />;
            case 'success': return <CheckCircle className="w-6 h-6 text-green-600" />;
            default: return <Info className="w-6 h-6 text-blue-600" />;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm m-4 animate-fade-in">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        {getIcon()}
                        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                    {message}
                </p>

                <div className="flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dialog;
