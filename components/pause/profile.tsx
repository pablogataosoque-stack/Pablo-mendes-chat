"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Grid3X3,
  Bookmark,
  Play,
  Heart,
  Share2,
  Link2,
  Edit3,
  ChevronRight,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  X,
  Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const userVideos = [
  { id: 1, views: "12.5k", likes: "1.2k", thumbnail: null },
  { id: 2, views: "8.2k", likes: "892", thumbnail: null },
  { id: 3, views: "25.1k", likes: "3.4k", thumbnail: null },
  { id: 4, views: "5.7k", likes: "456", thumbnail: null },
  { id: 5, views: "18.3k", likes: "2.1k", thumbnail: null },
  { id: 6, views: "9.8k", likes: "987", thumbnail: null },
  { id: 7, views: "32.4k", likes: "4.5k", thumbnail: null },
  { id: 8, views: "15.2k", likes: "1.8k", thumbnail: null },
  { id: 9, views: "7.1k", likes: "623", thumbnail: null },
];

const savedVideos = [
  { id: 101, views: "45.2k", likes: "5.6k", user: "@mariafernanda" },
  { id: 102, views: "23.1k", likes: "2.9k", user: "@pedrooficial" },
  { id: 103, views: "67.8k", likes: "8.1k", user: "@analuiza" },
];

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEditProfile: () => void;
}

function SettingsModal({ isOpen, onClose, onEditProfile }: SettingsModalProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showConfirmLogout, setShowConfirmLogout] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  
  // Privacy settings state
  const [privateAccount, setPrivateAccount] = useState(false);
  const [allowComments, setAllowComments] = useState(true);
  const [allowDuets, setAllowDuets] = useState(true);
  const [showLikes, setShowLikes] = useState(true);

  const handleAction = (action: string) => {
    switch (action) {
      case "edit":
        onClose();
        onEditProfile();
        break;
      case "notifications":
        setNotificationsEnabled(!notificationsEnabled);
        break;
      case "privacy":
        setShowPrivacy(true);
        break;
      case "share":
        if (navigator.share) {
          navigator.share({
            title: "Pause - Pablo Mendes",
            text: "Confira meu perfil no Pause!",
            url: window.location.href,
          });
        } else {
          navigator.clipboard.writeText(window.location.href);
          setLinkCopied(true);
          setTimeout(() => setLinkCopied(false), 2000);
        }
        break;
      case "help":
        setShowHelp(true);
        break;
      case "logout":
        setShowConfirmLogout(true);
        break;
      default:
        break;
    }
  };

  const settingsItems = [
    { icon: Edit3, label: "Editar Perfil", action: "edit" },
    { icon: Bell, label: notificationsEnabled ? "Notificacoes: Ativadas" : "Notificacoes: Desativadas", action: "notifications", toggle: true },
    { icon: Shield, label: "Privacidade", action: "privacy" },
    { icon: Link2, label: linkCopied ? "Link copiado!" : "Compartilhar Perfil", action: "share", success: linkCopied },
    { icon: HelpCircle, label: "Ajuda", action: "help" },
    { icon: LogOut, label: "Sair", action: "logout", destructive: true },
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
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[280px] bg-card border-l border-border z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-semibold text-foreground">
                Configuracoes
              </span>
              <Button variant="ghost" size="icon-sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 py-2">
              {settingsItems.map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleAction(item.action)}
                  className={`w-full flex items-center gap-3 h-12 px-4 hover:bg-secondary transition-colors ${
                    item.destructive ? "text-destructive" : item.success ? "text-accent" : "text-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="flex-1 text-left text-sm">{item.label}</span>
                  {item.toggle ? (
                    <div 
                      className={`w-11 h-6 rounded-full transition-colors relative ${notificationsEnabled ? "bg-accent" : "bg-muted"}`}
                      role="switch"
                      aria-checked={notificationsEnabled}
                    >
                      <motion.div 
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                        animate={{ left: notificationsEnabled ? 22 : 4 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-border text-center">
              <p className="text-xs text-muted-foreground">Pause v1.0.0</p>
            </div>
          </motion.div>

          {/* Privacy Modal */}
          <AnimatePresence>
            {showPrivacy && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4"
              >
                <div className="absolute inset-0 bg-black/60" onClick={() => setShowPrivacy(false)} />
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative bg-card rounded-2xl p-6 max-w-sm w-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-foreground">Privacidade</h3>
                    <Button variant="ghost" size="icon-sm" onClick={() => setShowPrivacy(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <button
                      onClick={() => setPrivateAccount(!privateAccount)}
                      className="w-full flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground text-left">Conta privada</p>
                        <p className="text-xs text-muted-foreground text-left">Apenas seguidores veem seus videos</p>
                      </div>
                      <div className={`w-11 h-6 rounded-full transition-colors relative ${privateAccount ? "bg-accent" : "bg-muted"}`}>
                        <motion.div 
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                          animate={{ left: privateAccount ? 22 : 4 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </button>
                    <button
                      onClick={() => setAllowComments(!allowComments)}
                      className="w-full flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground text-left">Permitir comentarios</p>
                        <p className="text-xs text-muted-foreground text-left">Outros podem comentar seus videos</p>
                      </div>
                      <div className={`w-11 h-6 rounded-full transition-colors relative ${allowComments ? "bg-accent" : "bg-muted"}`}>
                        <motion.div 
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                          animate={{ left: allowComments ? 22 : 4 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </button>
                    <button
                      onClick={() => setAllowDuets(!allowDuets)}
                      className="w-full flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground text-left">Permitir duetos</p>
                        <p className="text-xs text-muted-foreground text-left">Outros podem fazer duetos com voce</p>
                      </div>
                      <div className={`w-11 h-6 rounded-full transition-colors relative ${allowDuets ? "bg-accent" : "bg-muted"}`}>
                        <motion.div 
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                          animate={{ left: allowDuets ? 22 : 4 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </button>
                    <button
                      onClick={() => setShowLikes(!showLikes)}
                      className="w-full flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground text-left">Mostrar curtidas</p>
                        <p className="text-xs text-muted-foreground text-left">Exibir contagem de curtidas publicamente</p>
                      </div>
                      <div className={`w-11 h-6 rounded-full transition-colors relative ${showLikes ? "bg-accent" : "bg-muted"}`}>
                        <motion.div 
                          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                          animate={{ left: showLikes ? 22 : 4 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Help Modal */}
          <AnimatePresence>
            {showHelp && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4"
              >
                <div className="absolute inset-0 bg-black/60" onClick={() => setShowHelp(false)} />
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative bg-card rounded-2xl p-6 max-w-sm w-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-foreground">Central de Ajuda</h3>
                    <Button variant="ghost" size="icon-sm" onClick={() => setShowHelp(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-3">
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <HelpCircle className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Perguntas frequentes</p>
                        <p className="text-xs text-muted-foreground">Encontre respostas rapidas</p>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Seguranca da conta</p>
                        <p className="text-xs text-muted-foreground">Proteja sua conta</p>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Edit3 className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Reportar problema</p>
                        <p className="text-xs text-muted-foreground">Nos conte o que aconteceu</p>
                      </div>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Bell className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Fale conosco</p>
                        <p className="text-xs text-muted-foreground">Entre em contato com o suporte</p>
                      </div>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Confirm Logout Modal */}
          <AnimatePresence>
            {showConfirmLogout && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4"
              >
                <div className="absolute inset-0 bg-black/60" onClick={() => setShowConfirmLogout(false)} />
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative bg-card rounded-2xl p-6 max-w-sm w-full text-center"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">Sair da conta?</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Voce precisara fazer login novamente para acessar sua conta.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setShowConfirmLogout(false)}
                    >
                      Cancelar
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={() => {
                        setShowConfirmLogout(false);
                        onClose();
                      }}
                    >
                      Sair
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  avatarUrl: string | null;
  onAvatarChange: (url: string | null) => void;
}

function EditProfileModal({ isOpen, onClose, avatarUrl, onAvatarChange }: EditProfileModalProps) {
  const [name, setName] = useState("Pablo Mendes");
  const [username, setUsername] = useState("pablomendes");
  const [bio, setBio] = useState("Criador de conteudo | Brasil");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      onAvatarChange(url);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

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
            className="fixed bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl z-50 max-h-[85vh] flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Cancelar
              </Button>
              <span className="font-semibold text-foreground">Editar Perfil</span>
              <Button size="sm">Salvar</Button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Avatar */}
              <div className="flex flex-col items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <div className="relative">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Avatar"
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center text-3xl font-bold text-accent-foreground">
                      P
                    </div>
                  )}
                  <Button
                    size="icon-sm"
                    className="absolute bottom-0 right-0 rounded-full"
                    onClick={triggerFileInput}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <button
                  className="text-sm text-accent font-medium"
                  onClick={triggerFileInput}
                >
                  Alterar foto
                </button>
              </div>

              {/* Fields */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">
                    Nome
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-secondary rounded-lg px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">
                    Usuario
                  </label>
                  <div className="flex items-center bg-secondary rounded-lg px-4 py-3">
                    <span className="text-muted-foreground">@</span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="flex-1 bg-transparent text-foreground outline-none ml-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-1">
                    Bio
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    maxLength={150}
                    className="w-full bg-secondary rounded-lg px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-right">
                    {bio.length}/150
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Profile() {
  const [activeTab, setActiveTab] = useState<"videos" | "saved">("videos");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [stats] = useState({
    posts: 24,
    followers: "1.2k",
    following: 342,
  });

  const currentVideos = activeTab === "videos" ? userVideos : savedVideos;

  return (
    <>
      <div className="pb-6">
        {/* Header */}
        <div className="p-6 pb-0">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-accent/20"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-2xl font-bold ring-4 ring-accent/20">
                  P
                </div>
              )}
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Pablo Mendes
                </h2>
                <p className="text-muted-foreground text-sm">@pablomendes</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSettingsOpen(true)}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>

          {/* Bio */}
          <p className="text-sm text-foreground/80 mb-5">
            Criador de conteudo | Brasil
          </p>

          {/* Stats */}
          <div className="flex gap-6 mb-6">
            <button className="text-center group">
              <p className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {stats.posts}
              </p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </button>
            <button className="text-center group">
              <p className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {stats.followers}
              </p>
              <p className="text-xs text-muted-foreground">Seguidores</p>
            </button>
            <button className="text-center group">
              <p className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {stats.following}
              </p>
              <p className="text-xs text-muted-foreground">Seguindo</p>
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <Button
              className="flex-1"
              size="lg"
              onClick={() => setEditProfileOpen(true)}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
            <Button variant="outline" size="icon-lg">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            <Button
              variant="ghost"
              onClick={() => setActiveTab("videos")}
              className={`flex-1 h-12 rounded-none relative ${
                activeTab === "videos"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <Grid3X3 className="w-5 h-5" />
              {activeTab === "videos" && (
                <motion.div
                  layoutId="profile-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                />
              )}
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActiveTab("saved")}
              className={`flex-1 h-12 rounded-none relative ${
                activeTab === "saved"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <Bookmark className="w-5 h-5" />
              {activeTab === "saved" && (
                <motion.div
                  layoutId="profile-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                />
              )}
            </Button>
          </div>
        </div>

        {/* Video Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-0.5 mt-0.5"
          >
            {currentVideos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                className="aspect-[9/16] bg-secondary relative group cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <Play className="w-6 h-6" />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                  <div className="flex items-center gap-1 text-white text-sm">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>{video.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/70 text-xs">
                    <Play className="w-3 h-3 fill-current" />
                    <span>{video.views}</span>
                  </div>
                </div>
                <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 text-white text-[10px] bg-black/50 px-1.5 py-0.5 rounded">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>{video.views}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state for saved */}
        {activeTab === "saved" && savedVideos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Bookmark className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-foreground font-medium">Nenhum video salvo</p>
            <p className="text-sm text-muted-foreground mt-1">
              Videos salvos aparecerao aqui
            </p>
          </div>
        )}
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onEditProfile={() => setEditProfileOpen(true)}
      />
      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        avatarUrl={avatarUrl}
        onAvatarChange={setAvatarUrl}
      />
    </>
  );
}
