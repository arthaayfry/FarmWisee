import React, { useRef, useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import { validateFile } from '../utils/validators';

const FileUpload = ({ onFileSelect }) => {
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState(null);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const validateAndSetFile = (file) => {
        const { isValid, error: validationError } = validateFile(file);
        if (!isValid) {
            setError(validationError);
            setSelectedFile(null);
            // Optional: Show global dialog via parent if needed, but local error is good too
        } else {
            setError(null);
            setSelectedFile(file);
            onFileSelect(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const removeFile = (e) => {
        e.stopPropagation();
        setSelectedFile(null);
        setError(null);
        onFileSelect(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="w-full">
            <div
                className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl transition-all duration-200 ${dragActive
                        ? 'border-primary bg-green-50'
                        : selectedFile
                            ? 'border-green-200 bg-green-50/30'
                            : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleChange}
                />

                {selectedFile ? (
                    <div className="flex items-center gap-3 px-4">
                        <FileText className="w-8 h-8 text-primary" />
                        <div className="text-left">
                            <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{selectedFile.name}</p>
                            <p className="text-xs text-green-600 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> Ready to upload
                            </p>
                        </div>
                        <button
                            onClick={removeFile}
                            className="p-1 hover:bg-red-100 text-red-500 rounded-full transition-colors ml-4"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 cursor-pointer">
                        <Upload className={`w-8 h-8 mb-2 ${dragActive ? 'text-primary' : 'text-gray-400'}`} />
                        <p className="mb-1 text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF or DOCX (MAX. 5MB)</p>
                    </div>
                )}
            </div>
            {error && <p className="mt-2 text-sm text-red-500 text-center">{error}</p>}
        </div>
    );
};

export default FileUpload;
