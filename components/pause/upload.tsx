"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload as UploadIcon,
  Video,
  X,
  Check,
  Loader2,
  Music,
  Hash,
  AtSign,
  Globe,
  Lock,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Privacy = "public" | "followers" | "private";

export function Upload() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [caption, setCaption] = useState("");
  const [privacy, setPrivacy] = useState<Privacy>("public");
  const [allowComments, setAllowComments] = useState(true);
  const [allowDuet, setAllowDuet] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setVideoFile(file);
      setUploaded(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setVideoFile(file);
      setUploaded(false);
    }
  };

  const handleUpload = () => {
    if (!videoFile) return;

    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      setTimeout(() => {
        setUploading(false);
        setUploaded(true);
        setVideoFile(null);
        setCaption("");
        if (fileInputRef.current) fileInputRef.current.value = "";
        setTimeout(() => setUploaded(false), 4000);
      }, 500);
    }, 2500);
  };

  const removeFile = () => {
    setVideoFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const privacyOptions = [
    { value: "public" as Privacy, label: "Publico", icon: Globe },
    { value: "followers" as Privacy, label: "Seguidores", icon: Users },
    { value: "private" as Privacy, label: "Privado", icon: Lock },
  ];

  return (
    <div className="p-6 max-w-lg mx-auto pb-24">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Criar</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Compartilhe seu momento com o mundo
        </p>
      </div>

      {/* Upload Area */}
      <Card className="bg-card border-border mb-6">
        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            {!videoFile ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
                  dragOver
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-muted-foreground hover:bg-secondary/30"
                }`}
              >
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ scale: dragOver ? 1.1 : 1 }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                      dragOver ? "bg-accent/20" : "bg-secondary"
                    }`}
                  >
                    <UploadIcon
                      className={`w-7 h-7 ${
                        dragOver ? "text-accent" : "text-muted-foreground"
                      }`}
                    />
                  </motion.div>
                  <div>
                    <p className="text-foreground font-medium">
                      Arraste seu video aqui
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      ou clique para selecionar
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                      MP4
                    </span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                      MOV
                    </span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                      AVI
                    </span>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                      ate 500MB
                    </span>
                  </div>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex gap-4">
                  {/* Video Preview */}
                  <div className="w-32 h-44 rounded-xl bg-secondary flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
                    <Video className="w-10 h-10 text-muted-foreground" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="text-[10px] text-white font-medium truncate">
                        {videoFile.name}
                      </div>
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground truncate max-w-[200px]">
                          {videoFile.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                      <Button variant="ghost" size="icon-sm" onClick={removeFile}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-accent">
                      <Check className="w-3 h-3" />
                      <span>Video pronto para publicar</span>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Trocar video
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Caption and Options */}
      <AnimatePresence>
        {videoFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Caption */}
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Escreva uma legenda..."
                  maxLength={300}
                  rows={3}
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none resize-none text-sm"
                />
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon-sm">
                      <AtSign className="w-4 h-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Hash className="w-4 h-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <Music className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {caption.length}/300
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Privacy */}
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-foreground mb-3">
                  Quem pode ver
                </p>
                <div className="flex gap-2">
                  {privacyOptions.map((option) => (
                    <Button
                      key={option.value}
                      variant={privacy === option.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPrivacy(option.value)}
                      className="flex-1"
                    >
                      <option.icon className="w-4 h-4 mr-1" />
                      {option.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Options */}
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">
                    Permitir comentarios
                  </span>
                  <button
                    onClick={() => setAllowComments(!allowComments)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      allowComments ? "bg-accent" : "bg-secondary"
                    }`}
                  >
                    <motion.div
                      animate={{ x: allowComments ? 20 : 2 }}
                      className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Permitir dueto</span>
                  <button
                    onClick={() => setAllowDuet(!allowDuet)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      allowDuet ? "bg-accent" : "bg-secondary"
                    }`}
                  >
                    <motion.div
                      animate={{ x: allowDuet ? 20 : 2 }}
                      className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                    />
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Upload Button */}
            <Button
              onClick={handleUpload}
              disabled={uploading}
              size="lg"
              className="w-full relative overflow-hidden"
            >
              {uploading ? (
                <>
                  <motion.div
                    className="absolute inset-0 bg-accent/30"
                    initial={{ x: "-100%" }}
                    animate={{ x: `${uploadProgress - 100}%` }}
                  />
                  <span className="relative flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando... {Math.round(uploadProgress)}%
                  </span>
                </>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Publicar
                </span>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {uploaded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-24 left-4 right-4 max-w-lg mx-auto"
          >
            <Card className="bg-accent/10 border-accent/20">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-accent">
                    Video publicado!
                  </p>
                  <p className="text-xs text-accent/70">
                    Seu video esta visivel no feed
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
