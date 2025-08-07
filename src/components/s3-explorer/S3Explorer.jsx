import React, { useEffect, useRef, useState } from 'react';

const S3Explorer = () => {
  const [bucketName, setBucketName] = useState('');
  const [objects, setObjects] = useState([]);
  const [folders, setFolders] = useState([]);
  const [currentPath, setCurrentPath] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hideFolders, setHideFolders] = useState(false);
  const [viewMode, setViewMode] = useState('folder'); // 'folder' or 'bucket'
  const [objectCount, setObjectCount] = useState(0);

  // Load AWS SDK
  useEffect(() => {
    const loadAWSSDK = async () => {
      if (typeof window !== 'undefined' && !window.AWS) {
        const script = document.createElement('script');
        script.src = 'https://sdk.amazonaws.com/js/aws-sdk-2.1571.0.min.js';
        script.onload = () => {
          console.log('AWS SDK loaded');
          // Initialize AWS config
          window.AWS.config.region = 'us-east-1';
        };
        document.head.appendChild(script);
      }
    };

    loadAWSSDK();
  }, []);

  const bytesToSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const listObjects = async (bucket, prefix = '', delimiter = '/') => {
    if (!window.AWS || !bucket) return;

    setLoading(true);
    setError('');

    try {
      const s3 = new window.AWS.S3();
      const params = {
        Bucket: bucket,
        Prefix: prefix,
        Delimiter: delimiter
      };

      const data = await s3.listObjectsV2(params).promise();
      
      // Filter out the current directory and index.html
      const filteredContents = data.Contents.filter(obj => 
        obj.Key !== prefix && 
        obj.Key !== 'index.html' && 
        obj.Key !== 's3_id.txt'
      );

      setObjects(filteredContents);
      setFolders(data.CommonPrefixes || []);
      setObjectCount(filteredContents.length + (data.CommonPrefixes?.length || 0));
      setCurrentPath(prefix);
    } catch (err) {
      console.error('Error listing objects:', err);
      setError(`Error accessing S3 bucket ${bucket}: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleBucketSubmit = (e) => {
    e.preventDefault();
    if (bucketName.trim()) {
      listObjects(bucketName.trim());
    }
  };

  const handleFolderClick = (prefix) => {
    listObjects(bucketName, prefix, viewMode === 'folder' ? '/' : '');
  };

  const handleFileClick = (key) => {
    const url = `https://${bucketName}.s3.amazonaws.com/${encodeURIComponent(key)}`;
    window.open(url, '_blank');
  };

  const handleRefresh = () => {
    if (bucketName) {
      listObjects(bucketName, currentPath, viewMode === 'folder' ? '/' : '');
    }
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    if (bucketName) {
      listObjects(bucketName, currentPath, mode === 'folder' ? '/' : '');
    }
  };

  const filteredObjects = hideFolders 
    ? objects.filter(obj => !obj.Key.endsWith('/'))
    : objects;

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">AWS S3 Explorer</h1>
          
          {/* Bucket Input */}
          <form onSubmit={handleBucketSubmit} className="mb-6">
            <div className="flex gap-4 items-center">
              <input
                type="text"
                value={bucketName}
                onChange={(e) => setBucketName(e.target.value)}
                placeholder="Enter S3 bucket name"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors duration-200"
              >
                Load Bucket
              </button>
            </div>
          </form>

          {/* Controls */}
          {bucketName && (
            <div className="flex flex-wrap gap-4 items-center mb-6">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="hideFolders"
                  checked={hideFolders}
                  onChange={(e) => setHideFolders(e.target.checked)}
                  className="rounded"
                />
                <label htmlFor="hideFolders">Hide folders</label>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleViewModeChange('folder')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    viewMode === 'folder' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Folder View
                </button>
                <button
                  onClick={() => handleViewModeChange('bucket')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    viewMode === 'bucket' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Bucket View
                </button>
              </div>

              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Refresh'}
              </button>

              <span className="text-sm text-gray-400">
                Objects: {objectCount}
              </span>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mb-4 p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-200">
              {error}
            </div>
          )}

          {/* Breadcrumb */}
          {currentPath && (
            <div className="mb-4">
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2">
                  <li>
                    <button
                      onClick={() => listObjects(bucketName, '', viewMode === 'folder' ? '/' : '')}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      {bucketName}
                    </button>
                  </li>
                  {currentPath.split('/').filter(Boolean).map((segment, index, array) => (
                    <li key={index} className="flex items-center">
                      <span className="text-gray-400 mx-2">/</span>
                      {index === array.length - 1 ? (
                        <span className="text-gray-300">{segment}</span>
                      ) : (
                        <button
                          onClick={() => {
                            const path = array.slice(0, index + 1).join('/') + '/';
                            listObjects(bucketName, path, viewMode === 'folder' ? '/' : '');
                          }}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          {segment}
                        </button>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          )}
        </div>

        {/* Objects Table */}
        {bucketName && (
          <div className="bg-gray-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Last Modified
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                      Size
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {/* Folders */}
                  {!hideFolders && folders.map((folder, index) => (
                    <tr key={`folder-${index}`} className="hover:bg-gray-700">
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleFolderClick(folder.Prefix)}
                          className="text-blue-400 hover:text-blue-300 font-medium flex items-center"
                        >
                          <span className="mr-2">📁</span>
                          {folder.Prefix.split('/').slice(-2, -1)[0]}/
                        </button>
                      </td>
                      <td className="px-6 py-4 text-gray-400">-</td>
                      <td className="px-6 py-4 text-gray-400">-</td>
                    </tr>
                  ))}
                  
                  {/* Files */}
                  {filteredObjects.map((object, index) => (
                    <tr key={`object-${index}`} className="hover:bg-gray-700">
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleFileClick(object.Key)}
                          className="text-blue-400 hover:text-blue-300 font-medium flex items-center"
                        >
                          <span className="mr-2">📄</span>
                          {object.Key.split('/').pop()}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {formatDate(object.LastModified)}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {bytesToSize(object.Size)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {bucketName && !loading && objects.length === 0 && folders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No objects found in this bucket.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default S3Explorer; 