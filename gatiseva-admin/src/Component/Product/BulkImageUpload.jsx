import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { adminAPI } from '../../services/api';

const BulkImageUpload = () => {
  const { darkMode } = useTheme();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.zip')) {
      setUploadStatus({
        success: false,
        message: 'Please select a ZIP file only'
      });
      return;
    }

    // Validate file size (100MB limit)
    if (file.size > 100 * 1024 * 1024) {
      setUploadStatus({
        success: false,
        message: 'File size must be less than 100MB'
      });
      return;
    }

    setSelectedFile(file);
    setUploadStatus(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadStatus(null);
    setProgress(0);

    try {
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 500);

      const response = await adminAPI.bulkUploadImages(selectedFile);

      clearInterval(progressInterval);
      setProgress(100);

      setUploadStatus({
        success: true,
        message: 'Bulk image upload completed successfully!',
        data: response.data.data
      });

      setSelectedFile(null);
    } catch (error) {
      setProgress(0);
      setUploadStatus({
        success: false,
        message: error.response?.data?.message || 'Upload failed. Please try again.'
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex justify-center items-start`}>
      <div className="w-full max-w-4xl">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl overflow-hidden transition-colors duration-200`}>

          {/* Header */}
          <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-colors duration-200`}>
            <h1 className={`text-2xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
              Bulk Image Upload
            </h1>
            <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Upload a ZIP file containing product images. Images will be automatically matched to products using filename patterns.
            </p>
          </div>

          {/* Upload Section */}
          <div className="p-6">
            {/* File Selection */}
            <div className="mb-6">
              <label
                htmlFor="zip-upload"
                className={`block w-full p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ${
                  darkMode
                    ? 'border-gray-600 hover:border-gray-500 bg-gray-700/50'
                    : 'border-gray-300 hover:border-gray-400 bg-gray-50'
                }`}
              >
                <div className="text-center">
                  <svg
                    className={`mx-auto h-12 w-12 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`}
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                    <p className="text-lg font-medium">
                      {selectedFile ? selectedFile.name : 'Click to select ZIP file'}
                    </p>
                    <p className={`mt-1 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      ZIP files up to 100MB
                    </p>
                  </div>
                </div>
                <input
                  id="zip-upload"
                  type="file"
                  accept=".zip"
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            </div>

            {/* Upload Button */}
            {selectedFile && (
              <div className="mb-6">
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className={`w-full py-3 px-4 rounded-lg text-white font-medium transition duration-150 ${
                    isUploading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isUploading ? 'Uploading...' : 'Upload and Process Images'}
                </button>
              </div>
            )}

            {/* Progress Bar */}
            {isUploading && (
              <div className="mb-6">
                <div className={`w-full bg-gray-200 rounded-full h-2.5 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className={`text-sm mt-2 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Processing... {progress}%
                </p>
              </div>
            )}

            {/* Status Display */}
            {uploadStatus && (
              <div className={`mb-6 p-4 rounded-lg ${
                uploadStatus.success
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center">
                  <div className={`flex-shrink-0 ${uploadStatus.success ? 'text-green-400' : 'text-red-400'}`}>
                    {uploadStatus.success ? (
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="ml-3">
                    <h3 className={`text-sm font-medium ${uploadStatus.success ? 'text-green-800' : 'text-red-800'}`}>
                      {uploadStatus.message}
                    </h3>
                  </div>
                </div>

                {/* Detailed Results */}
                {uploadStatus.data && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{uploadStatus.data.uploaded}</div>
                      <div className="text-sm text-gray-600">Images Uploaded</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{uploadStatus.data.matched}</div>
                      <div className="text-sm text-gray-600">Products Matched</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-600">{uploadStatus.data.unmatched}</div>
                      <div className="text-sm text-gray-600">Unmatched Files</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">{uploadStatus.data.failedUploads}</div>
                      <div className="text-sm text-gray-600">Upload Failures</div>
                    </div>
                  </div>
                )}

                {/* Unmatched Files List */}
                {uploadStatus.data && uploadStatus.data.unmatchedFiles && uploadStatus.data.unmatchedFiles.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-800 mb-2">Unmatched Files:</h4>
                    <div className={`max-h-32 overflow-y-auto p-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                      <ul className="text-xs space-y-1">
                        {uploadStatus.data.unmatchedFiles.slice(0, 10).map((file, index) => (
                          <li key={index} className="text-gray-600">{file}</li>
                        ))}
                        {uploadStatus.data.unmatchedFiles.length > 10 && (
                          <li className="text-gray-500">... and {uploadStatus.data.unmatchedFiles.length - 10} more</li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Instructions */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-blue-50'}`}>
              <h3 className="text-sm font-medium text-blue-800 mb-2">How it works:</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Upload a ZIP file containing product images</li>
                <li>• Images are automatically extracted and uploaded to Cloudinary</li>
                <li>• Filenames are matched against product slugs or image codes</li>
                <li>• First image for each product becomes the primary image</li>
                <li>• Example: "APPLE01.jpg" matches product with slug "apple01"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkImageUpload;
