"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, X, CheckCircle2, AlertCircle } from "lucide-react";
import { PremiumCard } from "./Card";
import { scaleUp, fadeInUp } from "@/src/lib/animations/framer-variants";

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

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, [maxSize]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  }, [maxSize]);

  const processFile = (file: File) => {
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
    simulateUpload(file);
  };

  const simulateUpload = async (file: File) => {
    setUploading(true);
    
    // Simulate upload progress
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setUploading(false);
    setUploaded(true);
    onUpload(file);
  };

  const removeFile = () => {
    setFile(null);
    setError(null);
    setUploading(false);
    setUploaded(false);
  };

  return (
    <PremiumCard variant="glass" className={`relative ${className}`}>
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
                transition-all duration-300
                ${isDragging 
                  ? "border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/5" 
                  : "border-[var(--glass-border)] hover:border-[var(--color-burgundy)]/50"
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
                  animate={isDragging ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--color-burgundy)]/10 to-[var(--color-burgundy)]/5 flex items-center justify-center"
                >
                  <Upload className="w-10 h-10 text-[var(--color-burgundy)]" />
                </motion.div>
                
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-[var(--color-white)]">
                    {isDragging ? "Drop your resume here" : "Drag & drop your resume"}
                  </p>
                  <p className="text-sm text-[var(--color-white-muted)]">
                    or click to browse files
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {["PDF", "DOCX", "DOC", "TXT", "RTF", "ODT", "PNG", "JPG"].map((format) => (
                    <span
                      key={format}
                      className="px-3 py-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-xs font-medium text-[var(--color-white-muted)]"
                    >
                      {format}
                    </span>
                  ))}
                </div>
                
                <p className="text-xs text-[var(--color-white-muted)]">
                  Maximum file size: 10MB
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {file && (
          <motion.div
            key="file"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6"
          >
            <div className="flex items-start gap-4">
              {/* File Icon */}
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--color-burgundy)]/10 to-[var(--color-burgundy)]/5 flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-[var(--color-burgundy)]" />
              </div>
              
              {/* File Info */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-white)] truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-[var(--color-white-muted)]">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={removeFile}
                    className="p-1 rounded-lg hover:bg-[var(--glass-bg)] transition-colors"
                  >
                    <X className="w-4 h-4 text-[var(--color-white-muted)]" />
                  </button>
                </div>
                
                {/* Upload Progress */}
                {uploading && (
                  <div className="space-y-2">
                    <div className="h-2 rounded-full bg-[var(--color-gray-800)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2 }}
                        className="h-full bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]"
                      />
                    </div>
                    <p className="text-xs text-[var(--color-white-muted)]">Uploading...</p>
                  </div>
                )}
                
                {/* Success State */}
                {uploaded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-emerald-400"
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
                    className="flex items-center gap-2 text-red-400"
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
    </PremiumCard>
  );
}
