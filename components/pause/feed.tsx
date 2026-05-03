"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Music2,
  Bookmark,
  Play,
  Pause,
  Volume2,
  VolumeX,
  UserPlus,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const videos = [
  {
    id: 1,
    user: "@pablomendes",
    name: "Pablo Mendes",
    desc: "Momento incrivel capturado na praia",
    likes: 12500,
    comments: 234,
    shares: 89,
    music: "Som Original - Pablo",
    color: "from-emerald-900/20 to-teal-900/40",
    isFollowing: false,
  },
  {
    id: 2,
    user: "@analuiza",
    name: "Ana Luiza",
    desc: "Dia perfeito para criar conteudo novo",
    likes: 8200,
    comments: 156,
    shares: 45,
    music: "Trending Audio",
    color: "from-rose-900/20 to-pink-900/40",
    isFollowing: true,
  },
  {
    id: 3,
    user: "@pedrooficial",
    name: "Pedro Silva",
    desc: "Novo desafio aceito! Quem vem comigo?",
    likes: 25100,
    comments: 892,
    shares: 234,
    music: "Viral Sound 2026",
    color: "from-blue-900/20 to-indigo-900/40",
    isFollowing: false,
  },
  {
    id: 4,
    user: "@mariafernanda",
    name: "Maria Fernanda",
    desc: "Arte em movimento - nova coreografia",
    likes: 45300,
    comments: 1200,
    shares: 567,
    music: "Chill Vibes - Lofi",
    color: "from-amber-900/20 to-orange-900/40",
    isFollowing: false,
  },
];

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
}

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: number;
  commentsCount: number;
}

function CommentsModal({ isOpen, onClose, commentsCount }: CommentsModalProps) {
  const [comment, setComment] = useState("");
  const mockComments = [
    { id: 1, user: "@joao123", text: "Que video incrivel!", time: "2h" },
    { id: 2, user: "@maria_", text: "Amei demais", time: "3h" },
    { id: 3, user: "@lucas.oficial", text: "Conteudo top!", time: "5h" },
    { id: 4, user: "@ana_", text: "Inspirador", time: "8h" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-40"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl z-50 max-h-[70vh] flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-sm text-muted-foreground">
                {formatNumber(commentsCount)} comentarios
              </span>
              <Button variant="ghost" size="icon-sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {mockComments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">
                    {c.user.charAt(1).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{c.user}</span>
                      <span className="text-xs text-muted-foreground">
                        {c.time}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90">{c.text}</p>
                  </div>
                  <Button variant="ghost" size="icon-sm">
                    <Heart className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border flex gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Adicionar comentario..."
                className="flex-1 bg-secondary rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <Button
                size="sm"
                disabled={!comment.trim()}
                className="rounded-full"
              >
                Enviar
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Feed() {
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const [following, setFollowing] = useState<Record<number, boolean>>({
    2: true,
  });
  const [playing, setPlaying] = useState<Record<number, boolean>>({ 1: true });
  const [muted, setMuted] = useState(false);
  const [likeAnimation, setLikeAnimation] = useState<number | null>(null);
  const [commentsOpen, setCommentsOpen] = useState<{
    isOpen: boolean;
    videoId: number;
    count: number;
  }>({ isOpen: false, videoId: 0, count: 0 });
  const lastTapRef = useRef<number>(0);

  const handleLike = (videoId: number) => {
    setLiked((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  const handleDoubleTap = (videoId: number) => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      if (!liked[videoId]) {
        setLiked((prev) => ({ ...prev, [videoId]: true }));
        setLikeAnimation(videoId);
        setTimeout(() => setLikeAnimation(null), 800);
      }
    }
    lastTapRef.current = now;
  };

  const handleSave = (videoId: number) => {
    setSaved((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  const handleFollow = (videoId: number) => {
    setFollowing((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  const togglePlay = (videoId: number) => {
    setPlaying((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  return (
    <>
      <div className="snap-y snap-mandatory h-full overflow-y-scroll scroll-smooth">
        {videos.map((video, i) => (
          <div
            key={video.id}
            className="h-[calc(100vh-120px)] flex items-center justify-center snap-start relative px-4"
          >
            {/* Video container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              onClick={() => handleDoubleTap(video.id)}
              className={`w-full max-w-sm h-[75vh] bg-gradient-to-br ${video.color} rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-border cursor-pointer`}
            >
              {/* Video gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

              {/* Play/Pause indicator */}
              <div className="flex flex-col items-center gap-3 text-foreground/60 z-10">
                <motion.div
                  animate={{ scale: playing[video.id] ? 1 : 0.9 }}
                  className="w-20 h-20 rounded-full bg-secondary/80 backdrop-blur-sm flex items-center justify-center cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay(video.id);
                  }}
                >
                  {playing[video.id] ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </motion.div>
                <p className="text-sm font-medium">
                  {playing[video.id] ? "Reproduzindo" : "Pausado"}
                </p>
              </div>

              {/* Double tap like animation */}
              <AnimatePresence>
                {likeAnimation === video.id && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center z-20"
                  >
                    <Heart className="w-24 h-24 text-red-500 fill-red-500" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mute toggle */}
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm hover:bg-black/50"
                onClick={(e) => {
                  e.stopPropagation();
                  setMuted(!muted);
                }}
              >
                {muted ? (
                  <VolumeX className="w-4 h-4 text-white" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white" />
                )}
              </Button>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: playing[video.id] ? "100%" : "30%" }}
                  transition={{
                    duration: playing[video.id] ? 15 : 0,
                    ease: "linear",
                  }}
                />
              </div>
            </motion.div>

            {/* User info */}
            <div className="absolute bottom-8 left-4 right-20 z-10">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm ring-2 ring-accent/50">
                    {video.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-foreground">
                        {video.user}
                      </h2>
                      {!following[video.id] && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-3 text-xs rounded-full border-foreground/30"
                          onClick={() => handleFollow(video.id)}
                        >
                          <UserPlus className="w-3 h-3 mr-1" />
                          Seguir
                        </Button>
                      )}
                      {following[video.id] && (
                        <span className="text-xs text-accent flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Seguindo
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{video.name}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {video.desc}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 backdrop-blur-sm rounded-full px-3 py-1.5 w-fit">
                  <Music2 className="w-3 h-3" />
                  <span className="truncate max-w-[180px]">{video.music}</span>
                </div>
              </motion.div>
            </div>

            {/* Action buttons */}
            <div className="absolute right-3 bottom-8 flex flex-col gap-5 z-10">
              <div className="flex flex-col items-center gap-1">
                <Button
                  variant="secondary"
                  size="icon-lg"
                  onClick={() => handleLike(video.id)}
                  className={`rounded-full transition-all ${
                    liked[video.id]
                      ? "bg-red-500/20 text-red-500 hover:bg-red-500/30 scale-110"
                      : "bg-secondary/80 backdrop-blur-sm"
                  }`}
                >
                  <Heart
                    className={`w-6 h-6 transition-all ${
                      liked[video.id] ? "fill-current scale-110" : ""
                    }`}
                  />
                </Button>
                <span className="text-xs text-foreground font-medium">
                  {formatNumber(video.likes + (liked[video.id] ? 1 : 0))}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <Button
                  variant="secondary"
                  size="icon-lg"
                  className="rounded-full bg-secondary/80 backdrop-blur-sm"
                  onClick={() =>
                    setCommentsOpen({
                      isOpen: true,
                      videoId: video.id,
                      count: video.comments,
                    })
                  }
                >
                  <MessageCircle className="w-6 h-6" />
                </Button>
                <span className="text-xs text-foreground font-medium">
                  {formatNumber(video.comments)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <Button
                  variant="secondary"
                  size="icon-lg"
                  className="rounded-full bg-secondary/80 backdrop-blur-sm"
                >
                  <Share2 className="w-6 h-6" />
                </Button>
                <span className="text-xs text-foreground font-medium">
                  {formatNumber(video.shares)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <Button
                  variant="secondary"
                  size="icon-lg"
                  onClick={() => handleSave(video.id)}
                  className={`rounded-full transition-all ${
                    saved[video.id]
                      ? "bg-accent/20 text-accent hover:bg-accent/30 scale-110"
                      : "bg-secondary/80 backdrop-blur-sm"
                  }`}
                >
                  <Bookmark
                    className={`w-6 h-6 transition-all ${
                      saved[video.id] ? "fill-current" : ""
                    }`}
                  />
                </Button>
                <span className="text-xs text-foreground font-medium">
                  Salvar
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CommentsModal
        isOpen={commentsOpen.isOpen}
        onClose={() =>
          setCommentsOpen({ isOpen: false, videoId: 0, count: 0 })
        }
        videoId={commentsOpen.videoId}
        commentsCount={commentsOpen.count}
      />
    </>
  );
}
