import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Upload, FileText, X, CheckCircle, AlertCircle, Trash2, Eye } from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

const CustomerDocumentUpload = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState('');
  const [selectedDocumentType, setSelectedDocumentType] = useState('');

  const mockClaims = [
    { id: 'CLM-001', type: 'Health Insurance', status: 'In Progress' },
    { id: 'CLM-002', type: 'Car Insurance', status: 'Under Review' },
    { id: 'CLM-003', type: 'Life Insurance', status: 'Approved' }
  ];

  const documentTypes = [
    'Medical Records',
    'Hospital Bills',
    'Prescription Documents',
    'Insurance Policy',
    'Claim Forms',
    'Police Report',
    'Vehicle Registration',
    'Driving License',
    'Damage Assessment',
    'Property Documents',
    'Death Certificate',
    'Nominee Details',
    'Travel Itinerary',
    'Other'
  ];

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    // Only allow upload if both claim and document type are selected
    if (!selectedClaim || !selectedDocumentType) {
      alert('Please select both a claim and document type before uploading files.');
      return;
    }

    const newFiles: UploadedFile[] = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading',
      progress: 0
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach(file => {
      simulateUpload(file.id);
    });
  };

  // Reset uploaded files when claim or document type changes
  useEffect(() => {
    setUploadedFiles([]);
  }, [selectedClaim, selectedDocumentType]);

  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setUploadedFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, status: 'success', progress: 100 }
            : file
        ));
      } else {
        setUploadedFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, progress }
            : file
        ));
      }
    }, 200);
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf': return '📄';
      case 'doc':
      case 'docx': return '📝';
      case 'jpg':
      case 'jpeg':
      case 'png': return '🖼️';
      case 'xls':
      case 'xlsx': return '📊';
      default: return '📎';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-primary-500 backdrop-blur-md shadow-sm border-b border-primary-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                onClick={() => navigate('/customer-portal')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                <ArrowLeft className="h-5 w-5 text-white/80" />
              </Button>
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Upload Documents
                </h1>
                <p className="text-xs text-white/80 font-medium">Submit additional documents for your claims</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={() => navigate('/customer-portal')}
              className="border-2 border-blue-200 hover:border-blue-300 text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 rounded-xl transition-all duration-300"
            >
              Back to Portal
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            {/* Claim Selection */}
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Select Claim</CardTitle>
                <CardDescription>Choose the claim you want to upload documents for</CardDescription>
              </CardHeader>
              <CardContent>
                <select
                  value={selectedClaim}
                  onChange={(e) => setSelectedClaim(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-all duration-300"
                >
                  <option value="">Select a claim</option>
                  {mockClaims.map(claim => (
                    <option key={claim.id} value={claim.id}>
                      {claim.id} - {claim.type} ({claim.status})
                    </option>
                  ))}
                </select>
              </CardContent>
            </Card>

            {/* Document Type Selection */}
            {selectedClaim && (
              <Card className="border-none shadow-xl bg-white">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">Select Document Type</CardTitle>
                  <CardDescription>Choose the type of document you want to upload</CardDescription>
                </CardHeader>
                <CardContent>
                  <select
                    value={selectedDocumentType}
                    onChange={(e) => setSelectedDocumentType(e.target.value)}
                    className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none transition-all duration-300"
                  >
                    <option value="">Select a document type</option>
                    {documentTypes.map((type, index) => (
                      <option key={index} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </CardContent>
              </Card>
            )}

            {/* Upload Area */}
            {selectedDocumentType && (
              <Card className="border-none shadow-xl bg-white">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">Upload Documents</CardTitle>
                  <CardDescription>
                    Drag and drop files here or click to browse. Supported formats: PDF, DOC, DOCX, JPG, PNG, XLS, XLSX
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                      isDragOver 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-gray-300 hover:border-primary-400'
                    }`}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                  >
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      Drop files here or click to upload
                    </p>
                    <p className="text-gray-600 mb-4">
                      Maximum file size: 10MB per file
                    </p>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xls,.xlsx"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button className="bg-primary-500 hover:bg-primary-600 text-white">
                        Choose Files
                      </Button>
                    </label>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Document Types Guide */}
            {selectedClaim && (
              <Card className="border-none shadow-xl bg-white">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">Common Document Types</CardTitle>
                  <CardDescription>Here are some common documents you might need to upload</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {documentTypes.map((type, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                        <FileText className="h-4 w-4 text-primary-500" />
                        <span className="text-sm text-gray-700">{type}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Uploaded Files */}
          <div className="space-y-6">
            <Card className="border-none shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Uploaded Files</CardTitle>
                <CardDescription>
                  {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} uploaded
                  {selectedClaim && selectedDocumentType && (
                    <span className="block mt-1 text-sm">
                      Claim: {selectedClaim} | Type: {selectedDocumentType}
                    </span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {uploadedFiles.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No files uploaded yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {uploadedFiles.map(file => (
                      <div key={file.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <span className="text-2xl">{getFileIcon(file.name)}</span>
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                            <div className="flex items-center space-x-2">
                              {file.status === 'uploading' && (
                                <div className="flex items-center space-x-1">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                  <span className="text-xs text-gray-500">{Math.round(file.progress)}%</span>
                                </div>
                              )}
                              {file.status === 'success' && (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                              {file.status === 'error' && (
                                <AlertCircle className="h-4 w-4 text-red-500" />
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(file.id)}
                                className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                            {file.status === 'uploading' && (
                              <div className="w-24 bg-gray-200 rounded-full h-1">
                                <div 
                                  className="bg-blue-500 h-1 rounded-full transition-all duration-300"
                                  style={{ width: `${file.progress}%` }}
                                ></div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upload Summary */}
            {uploadedFiles.length > 0 && (
              <Card className="border-none shadow-xl bg-gradient-to-br from-white to-green-50/30">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-gray-900">Upload Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedClaim && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Selected Claim:</span>
                        <span className="font-semibold">{selectedClaim}</span>
                      </div>
                    )}
                    {selectedDocumentType && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Document Type:</span>
                        <span className="font-semibold">{selectedDocumentType}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Files:</span>
                      <span className="font-semibold">{uploadedFiles.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Successfully Uploaded:</span>
                      <span className="font-semibold text-green-600">
                        {uploadedFiles.filter(f => f.status === 'success').length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Currently Uploading:</span>
                      <span className="font-semibold text-blue-600">
                        {uploadedFiles.filter(f => f.status === 'uploading').length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Size:</span>
                      <span className="font-semibold">
                        {formatFileSize(uploadedFiles.reduce((acc, file) => acc + file.size, 0))}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-3">
                    <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white">
                      Submit All Documents
                    </Button>
                    <Button variant="outline" className="w-full">
                      Save as Draft
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDocumentUpload;
