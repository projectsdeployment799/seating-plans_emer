import { useState } from "react";
import "@/App.css";
import axios from "axios";
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [generatedFiles, setGeneratedFiles] = useState({
    plan: false,
    arrangement: false,
    signature: false
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.name.endsWith('.xlsx')) {
        setError("Please select an Excel file (.xlsx)");
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError("");
      setSuccess(false);
      setGeneratedFiles({ plan: false, arrangement: false, signature: false });
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data && response.data.success) {
        setSuccess(true);
        setGeneratedFiles({
          plan: true,
          arrangement: true,
          signature: true
        });
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.error || "Failed to generate files. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (filename) => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/download/${filename}`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download error:', err);
      setError("Failed to download file. Please try again.");
    }
  };

  const handleReset = async () => {
    try {
      await axios.get(`${BACKEND_URL}/api/reset`);
      setFile(null);
      setError("");
      setSuccess(false);
      setGeneratedFiles({ plan: false, arrangement: false, signature: false });
      document.getElementById('file-input').value = '';
    } catch (err) {
      console.error('Reset error:', err);
      setError("Failed to reset. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <FileSpreadsheet className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Seating Plan Generator</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Generate seating plans, arrangements, and signature lists from Excel files
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {/* Upload Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upload Excel File</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please upload an Excel file (.xlsx) with two sheets:
              <br />
              <span className="font-medium">Sheet 1:</span> Student roll numbers and details
              <br />
              <span className="font-medium">Sheet 2:</span> Room information (Room Number, Size, Number of Benches)
            </p>
            
            <div className="flex items-center gap-4">
              <label className="flex-1">
                <div className="relative">
                  <input
                    id="file-input"
                    type="file"
                    accept=".xlsx"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                  />
                </div>
              </label>
              
              <button
                onClick={handleUpload}
                disabled={!file || loading}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Generate
                  </>
                )}
              </button>
            </div>

            {file && (
              <div className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Selected file:</span> {file.name}
              </div>
            )}
          </div>

          {/* Status Messages */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-red-800">{error}</div>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-green-800">
                <div className="font-semibold">Files generated successfully!</div>
                <div className="text-sm mt-1">Download your files below</div>
              </div>
            </div>
          )}

          {/* Download Section */}
          {(generatedFiles.plan || generatedFiles.arrangement || generatedFiles.signature) && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Download Generated Files</h2>
              <div className="grid gap-4 md:grid-cols-3">
                <button
                  onClick={() => handleDownload('plan_updated.xlsx')}
                  disabled={!generatedFiles.plan}
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-blue-200"
                >
                  <Download className="w-8 h-8 text-blue-600" />
                  <div className="text-center">
                    <div className="font-semibold text-gray-800">Seating Plan</div>
                    <div className="text-xs text-gray-600 mt-1">plan_updated.xlsx</div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload('seating_arrangement.xlsx')}
                  disabled={!generatedFiles.arrangement}
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-purple-200"
                >
                  <Download className="w-8 h-8 text-purple-600" />
                  <div className="text-center">
                    <div className="font-semibold text-gray-800">Seating Arrangement</div>
                    <div className="text-xs text-gray-600 mt-1">seating_arrangement.xlsx</div>
                  </div>
                </button>

                <button
                  onClick={() => handleDownload('signature_list.xlsx')}
                  disabled={!generatedFiles.signature}
                  className="flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover:from-green-100 hover:to-green-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-green-200"
                >
                  <Download className="w-8 h-8 text-green-600" />
                  <div className="text-center">
                    <div className="font-semibold text-gray-800">Signature List</div>
                    <div className="text-xs text-gray-600 mt-1">signature_list.xlsx</div>
                  </div>
                </button>
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={handleReset}
                  className="px-6 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-all duration-200"
                >
                  Reset & Upload New File
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">How it works:</h3>
          <ol className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">1.</span>
              <span>Upload an Excel file with student roll numbers (Sheet 1) and room details (Sheet 2)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">2.</span>
              <span>Click "Generate" to create seating plans, arrangements, and signature lists</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-indigo-600">3.</span>
              <span>Download the generated Excel files for your examinations</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default App;