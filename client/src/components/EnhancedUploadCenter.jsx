
import { useState, useRef, useCallback } from "react";
import { Upload, FileText, Camera, Smartphone, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const EnhancedUploadCenter = ({ onUploadComplete }) => {
  const [uploadQueue, setUploadQueue] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Enhanced file validation
  const validateFile = (file) => {
    const maxSize = 25 * 1024 * 1024; // 25MB
    const allowedTypes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp',
      'application/pdf', 'text/plain', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (file.size > maxSize) {
      return { valid: false, error: 'File too large (max 25MB)' };
    }

    if (!allowedTypes.includes(file.mimetype || file.type)) {
      return { valid: false, error: 'Unsupported file type' };
    }

    return { valid: true };
  };

  // Enhanced upload with progress tracking
  const uploadFile = async (file) => {
    const uploadId = Date.now() + Math.random();
    
    // Add to queue with initial status
    const queueItem = {
      id: uploadId,
      file,
      name: file.name,
      size: file.size,
      status: 'uploading', // uploading, analyzing, complete, error
      progress: 0,
      error: null,
      analysis: null
    };

    setUploadQueue(prev => [...prev, queueItem]);

    try {
      // Step 1: Upload to S3
      updateQueueItem(uploadId, { status: 'uploading', progress: 25 });
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('documentType', detectDocumentType(file.name));

      const uploadResponse = await fetch('/api/storage/presign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type,
          size: file.size
        })
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to get upload URL');
      }

      const { uploadUrl, fileKey } = await uploadResponse.json();
      
      // Upload to S3
      updateQueueItem(uploadId, { progress: 50 });
      
      const s3Response = await fetch(uploadUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type
        }
      });

      if (!s3Response.ok) {
        throw new Error('Failed to upload file');
      }

      // Step 2: Register with inbox
      updateQueueItem(uploadId, { status: 'registering', progress: 75 });
      
      const registerResponse = await fetch('/api/inbox/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileKey,
          fileName: file.name,
          contentType: file.type,
          size: file.size
        })
      });

      if (!registerResponse.ok) {
        throw new Error('Failed to register upload');
      }

      const { uploadId: inboxId } = await registerResponse.json();

      // Step 3: Start AI Analysis
      updateQueueItem(uploadId, { status: 'analyzing', progress: 85 });
      
      const analysisResponse = await fetch(`/api/inbox/${inboxId}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!analysisResponse.ok) {
        throw new Error('Failed to start analysis');
      }

      const analysisResult = await analysisResponse.json();

      // Step 4: Complete
      updateQueueItem(uploadId, { 
        status: 'complete', 
        progress: 100,
        analysis: analysisResult.suggestions,
        inboxId
      });

      // Notify parent component
      if (onUploadComplete) {
        onUploadComplete({
          uploadId,
          inboxId,
          file,
          analysis: analysisResult.suggestions
        });
      }

    } catch (error) {
      console.error('Upload failed:', error);
      updateQueueItem(uploadId, { 
        status: 'error', 
        error: error.message || 'Upload failed',
        progress: 0
      });
    }
  };

  const updateQueueItem = (id, updates) => {
    setUploadQueue(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const detectDocumentType = (filename) => {
    const name = filename.toLowerCase();
    if (name.includes('license') || name.includes('dl')) return 'drivers_license';
    if (name.includes('ssn') || name.includes('social')) return 'ssn_card';
    if (name.includes('insurance')) return 'insurance_card';
    if (name.includes('utility') || name.includes('bill')) return 'utility_bill';
    return 'unknown';
  };

  // Handle file selection
  const handleFiles = useCallback(async (files) => {
    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
      const validation = validateFile(file);
      if (!validation.valid) {
        // Show error for invalid files
        const errorId = Date.now() + Math.random();
        setUploadQueue(prev => [...prev, {
          id: errorId,
          file,
          name: file.name,
          size: file.size,
          status: 'error',
          error: validation.error,
          progress: 0
        }]);
        continue;
      }

      // Upload valid files
      await uploadFile(file);
    }
  }, []);

  // Drag and drop handlers
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  // File input handlers
  const handleBrowseFiles = () => {
    fileInputRef.current?.click();
  };

  const handleTakePhoto = () => {
    cameraInputRef.current?.click();
  };

  const handleMobileUpload = () => {
    // For now, same as browse files but could be enhanced for mobile-specific features
    fileInputRef.current?.click();
  };

  const removeFromQueue = (id) => {
    setUploadQueue(prev => prev.filter(item => item.id !== id));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'uploading':
      case 'registering':
      case 'analyzing':
        return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />;
      case 'complete':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusText = (item) => {
    switch (item.status) {
      case 'uploading':
        return 'Uploading...';
      case 'registering':
        return 'Registering...';
      case 'analyzing':
        return 'Analyzing with AI...';
      case 'complete':
        return `Complete - ${item.analysis?.fields?.length || 0} fields extracted`;
      case 'error':
        return item.error || 'Upload failed';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          dragActive 
            ? 'border-blue-500 bg-blue-50 scale-105' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Upload Family Documents
        </h3>
        <p className="text-gray-600 mb-6">
          Drop files here or choose from the options below
        </p>

        {/* Upload Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={handleBrowseFiles}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <FileText className="w-5 h-5" />
            Browse Files
          </button>
          
          <button
            onClick={handleTakePhoto}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Camera className="w-5 h-5" />
            Take Photo
          </button>
          
          <button
            onClick={handleMobileUpload}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Smartphone className="w-5 h-5" />
            Mobile Upload
          </button>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.doc,.docx,.txt"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Upload Queue */}
      {uploadQueue.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-lg font-semibold text-gray-900">Upload Progress</h4>
          
          {uploadQueue.map((item) => (
            <div key={item.id} className="bg-white border rounded-lg p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <div>
                    <p className="font-medium text-gray-900 truncate max-w-xs">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {(item.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => removeFromQueue(item.id)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="mb-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{getStatusText(item)}</span>
                  {item.status !== 'error' && (
                    <span className="text-gray-500">{item.progress}%</span>
                  )}
                </div>
                
                {item.status !== 'error' && (
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        item.status === 'complete' ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Analysis Results Preview */}
              {item.status === 'complete' && item.analysis && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-green-800 mb-1">
                    Analysis Complete
                  </p>
                  <p className="text-sm text-green-700">
                    Extracted {item.analysis.fields?.length || 0} fields • 
                    Confidence: {item.analysis.confidence || 'Medium'}
                  </p>
                  {item.analysis.fields?.slice(0, 3).map((field, idx) => (
                    <div key={idx} className="text-xs text-green-600 mt-1">
                      {field.label}: {field.value}
                    </div>
                  ))}
                </div>
              )}

              {/* Error Display */}
              {item.status === 'error' && (
                <div className="mt-3 p-3 bg-red-50 rounded-lg">
                  <p className="text-sm font-medium text-red-800">Upload Failed</p>
                  <p className="text-sm text-red-700">{item.error}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EnhancedUploadCenter;
