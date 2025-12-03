import React, { useState, useRef } from 'react';
import { FileText, Upload, Trash2, CheckCircle, RefreshCw, AlertTriangle, Eye } from 'lucide-react';
import { StoredFile } from '../types';

interface FileStorageProps {
  storedFile: StoredFile | null;
  setStoredFile: (file: StoredFile | null) => void;
}

const FileStorage: React.FC<FileStorageProps> = ({ storedFile, setStoredFile }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (file.type !== 'text/plain') {
      alert("Only .txt files are allowed.");
      return;
    }

    setIsUploading(true);
    
    // Simulate server upload delay
    setTimeout(async () => {
      const text = await file.text();
      const preview = text.slice(0, 300) + (text.length > 300 ? '...' : '');
      
      const newFile: StoredFile = {
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        uploadedAt: new Date().toLocaleString(),
        contentPreview: preview
      };
      
      setStoredFile(newFile);
      setIsUploading(false);
    }, 1500);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDelete = () => {
    if(window.confirm("Are you sure you want to delete this file? The campaign using it will stop.")) {
        setStoredFile(null);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Persistent File Storage</h2>
        <p className="text-slate-400">
          Upload your message lists or token files here. 
          <span className="text-emerald-400 ml-2 font-medium">
            Files remain stored on server until explicitly deleted.
          </span>
        </p>
      </header>

      {/* Main Content Area */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur-sm">
        
        {!storedFile ? (
          /* Upload State */
          <div 
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 transition-all duration-200 ${
              dragActive 
              ? "border-blue-500 bg-blue-500/10" 
              : "border-slate-600 hover:border-slate-500 hover:bg-slate-700/30"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
             <div className="bg-slate-700 p-4 rounded-full mb-4">
                <Upload className={`w-8 h-8 ${isUploading ? 'animate-bounce text-blue-400' : 'text-slate-300'}`} />
             </div>
             
             {isUploading ? (
               <div className="text-center">
                 <h3 className="text-xl font-semibold text-white">Uploading to Server...</h3>
                 <p className="text-slate-400 mt-2">Saving to /var/www/fbapp/uploads/</p>
               </div>
             ) : (
               <div className="text-center">
                 <h3 className="text-xl font-semibold text-white">Drag & Drop your .txt file here</h3>
                 <p className="text-slate-400 mt-2 mb-6">or click to browse from your computer</p>
                 <button 
                  onClick={() => inputRef.current?.click()}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20"
                 >
                   Select Text File
                 </button>
                 <input 
                   ref={inputRef}
                   type="file" 
                   accept=".txt" 
                   className="hidden" 
                   onChange={handleChange}
                 />
               </div>
             )}
          </div>
        ) : (
          /* File Stored State */
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-lg">
                <CheckCircle className="text-emerald-500 w-6 h-6 flex-shrink-0" />
                <div>
                    <h4 className="text-emerald-400 font-semibold">File Active & Persisted</h4>
                    <p className="text-emerald-200/60 text-sm">This file is ready to be used in campaigns.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* File Info Card */}
                <div className="col-span-1 bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                    <div className="flex justify-center mb-6">
                        <FileText className="w-20 h-20 text-slate-600" />
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span className="text-slate-400">Filename</span>
                            <span className="text-white font-mono text-sm truncate max-w-[150px]">{storedFile.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span className="text-slate-400">Size</span>
                            <span className="text-white font-mono text-sm">{storedFile.size}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span className="text-slate-400">Uploaded</span>
                            <span className="text-white font-mono text-xs">{storedFile.uploadedAt}</span>
                        </div>
                    </div>
                    
                    <div className="mt-6 space-y-3">
                        <button 
                            onClick={handleDelete}
                            className="w-full py-2 flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 rounded-lg transition-colors"
                        >
                            <Trash2 size={16} />
                            Delete File
                        </button>
                        <button 
                             onClick={() => inputRef.current?.click()}
                             className="w-full py-2 flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors"
                        >
                            <RefreshCw size={16} />
                            Replace File
                        </button>
                         <input 
                            ref={inputRef}
                            type="file" 
                            accept=".txt" 
                            className="hidden" 
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Content Preview */}
                <div className="col-span-1 md:col-span-2 bg-slate-900/50 p-6 rounded-xl border border-slate-700 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-slate-300">
                        <Eye size={18} />
                        <h4 className="font-semibold">Content Preview (First 300 chars)</h4>
                    </div>
                    <div className="flex-1 bg-black/40 rounded-lg p-4 font-mono text-sm text-slate-400 overflow-y-auto max-h-[300px] border border-slate-800">
                        <pre className="whitespace-pre-wrap">{storedFile.contentPreview}</pre>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-amber-400 text-sm bg-amber-400/5 p-3 rounded-lg border border-amber-400/10">
                        <AlertTriangle size={16} />
                        <span>Ensure this file format matches your campaign requirements (one token/message per line).</span>
                    </div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileStorage;