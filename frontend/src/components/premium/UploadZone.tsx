"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, X, CheckCircle2, AlertCircle } from "lucide-react";

interface UploadZoneProps {
  onUpload: (file: File) => void;
  accept?: string;
  maxSize?: number;
  className?: string;
}

export function PremiumUploadZone({
  onUpload,
  accept = ".pdf,.docx,.doc,.txt,.rtf,.odt,.png,.jpg,.jpeg",
  maxSize = 10 * 1024 * 1024,
  className = ""
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = useCallback((file: File) => {
    setError(null);
    
    // Check file size
    if (file.size > maxSize) {
      setError("File size exceeds 10MB limit");
      return;
    }
    
    // Check file type
    const validTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword", "text/plain", "application/rtf", "application/vnd.oasis.opendocument.text", "image/png", "image/jpeg", "image/jpg"];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|docx|doc|txt|rtf|odt|png|jpg|jpeg)$/i)) {
      setError("Unsupported file format. Please use PDF, DOCX, DOC, TXT, RTF, ODT, PNG, or JPG");
      return;
    }
    
    setFile(file);
    handleFileUpload(file);
  }, [maxSize, onUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  }, [processFile]);

  const handleFileUpload = (file: File) => {
    setUploading(true);
    try {
      onUpload(file);
      setUploaded(true);
    } catch {
      setError("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
    setUploading(false);
    setUploaded(false);
  };

  return (
    <div
      className={`relative rounded-2xl bg-[#FFFFFF] border border-[#DDD6D5] overflow-hidden ${className}`}
      style={{ boxShadow: "0 10px 30px rgba(20,20,20,.08)" }}
    >
      <AnimatePresence mode="wait">
        {!file && (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative border-2 border-dashed rounded-2xl p-12
                transition-all duration-200 text-center
                ${isDragging 
                  ? "border-[#7A1E3A] bg-[#F7E7ED]" 
                  : "border-[#DDD6D5] hover:border-[#7A1E3A]"
                }
              `}
            >
              <input
                type="file"
                accept={accept}
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <motion.div
                  animate={isDragging ? { scale: 1.08 } : { scale: 1 }}
                  className="w-16 h-16 rounded-2xl bg-[#F7E7ED] border border-[#EBC3D2] flex items-center justify-center"
                >
                  <Upload className="w-8 h-8 text-[#7A1E3A]" />
                </motion.div>
                
                <div className="space-y-1">
                  <p className="text-base font-bold text-[#151515]">
                    {isDragging ? "Drop your resume here" : "Drag & drop your resume"}
                  </p>
                  <p className="text-xs text-[#57575F]">
                    or click to browse files
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {["PDF", "DOCX", "DOC", "TXT", "RTF", "ODT", "PNG", "JPG"].map((format) => (
                    <span
                      key={format}
                      className="px-2.5 py-0.5 rounded-full bg-[#F6F3F2] border border-[#DDD6D5] text-[11px] font-mono font-medium text-[#57575F]"
                    >
                      {format}
                    </span>
                  ))}
                </div>

                <div className="text-[11px] font-medium text-[#7A1E3A] bg-[#F4F7FC] px-3 py-1 rounded-full border border-[#F5D5DD]">
                  Engineering • Agriculture • Healthcare • Law • Arts • Commerce • Design • Education
                </div>
                
                <p className="text-[11px] font-mono text-[#787884]">
                  Maximum file size: 10MB
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {file && (
          <motion.div
            key="file"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="p-6"
          >
            <div className="flex items-start gap-4">
              {/* File Icon */}
              <div className="w-14 h-14 rounded-xl bg-[#F7E7ED] border border-[#EBC3D2] flex items-center justify-center flex-shrink-0">
                <FileText className="w-7 h-7 text-[#7A1E3A]" />
              </div>
              
              {/* File Info */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#151515] truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-[#787884] font-mono">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={removeFile}
                    className="p-1 rounded-lg hover:bg-[#F6F3F2] transition-colors border-none bg-transparent cursor-pointer"
                  >
                    <X className="w-4 h-4 text-[#787884]" />
                  </button>
                </div>
                
                {/* Upload Progress */}
                {uploading && (
                  <div className="space-y-1.5">
                    <div className="h-1.5 rounded-full bg-[#F6F3F2] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2 }}
                        className="h-full bg-[#7A1E3A]"
                      />
                    </div>
                    <p className="text-xs text-[#57575F]">Uploading...</p>
                  </div>
                )}
                
                {/* Success State */}
                {uploaded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-[#15803D]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Upload complete</span>
                  </motion.div>
                )}
                
                {/* Error State */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-[#DC2626]"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">{error}</span>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
