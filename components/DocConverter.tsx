
import React, { useState } from 'react';
import { Upload, FileType, FileText, CheckCircle, Loader2, Copy, Trash2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const DocConverter: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const processFile = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64 = await fileToBase64(file);
      
      const prompt = `Perform high-quality OCR on this document. 
        1. Extract all text accurately. 
        2. Format it cleanly in Markdown. 
        3. Preserve tables and structure if possible.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { text: prompt },
            { 
              inlineData: { 
                data: base64, 
                mimeType: file.type 
              } 
            }
          ]
        }
      });

      setResult(response.text || "No text could be extracted.");
    } catch (err: any) {
      setError(err.message || "An error occurred during conversion.");
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      alert("Copied to clipboard!");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">Document Converter & OCR</h2>
        <p className="text-gray-500">AI-powered extraction of text from images and PDFs.</p>
      </header>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-dashed border-gray-200 text-center">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="bg-blue-50 p-4 rounded-full">
              <Upload className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-800">
                {file ? file.name : "Select an image or PDF to convert"}
              </p>
              <p className="text-sm text-gray-500">Supports JPG, PNG, and PDF up to 10MB</p>
            </div>
            
            <label className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Browse Files
              <input 
                type="file" 
                className="hidden" 
                accept="image/*,application/pdf"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>

        {file && !result && (
          <div className="flex justify-center">
            <button
              onClick={processFile}
              disabled={isProcessing}
              className={`
                flex items-center space-x-2 px-8 py-4 rounded-xl font-bold text-white transition
                ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-100'}
              `}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing with AI...</span>
                </>
              ) : (
                <>
                  <FileType className="w-5 h-5" />
                  <span>Convert to Text (Doc)</span>
                </>
              )}
            </button>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center font-medium">
            {error}
          </div>
        )}

        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-4 pb-4 border-b">
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-bold">Conversion Successful</span>
              </div>
              <div className="flex space-x-2">
                <button onClick={copyToClipboard} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500" title="Copy">
                  <Copy className="w-5 h-5" />
                </button>
                <button onClick={() => {setResult(null); setFile(null);}} className="p-2 hover:bg-red-50 rounded-lg text-red-500" title="Delete">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="prose max-w-none text-gray-700 whitespace-pre-wrap font-mono text-sm max-h-[500px] overflow-y-auto bg-gray-50 p-4 rounded-lg border">
              {result}
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                 onClick={copyToClipboard}
                 className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition"
              >
                Copy Content
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocConverter;
