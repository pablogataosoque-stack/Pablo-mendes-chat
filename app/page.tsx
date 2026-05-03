"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, PlusSquare, User, Search, Bell, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Feed } from "@/components/pause/feed";
import { Upload } from "@/components/pause/upload";
import { Profile } from "@/components/pause/profile";

type Tab = "feed" | "discover" | "upload" | "profile";

export default function PauseApp() {
  const [tab, setTab] = useState<Tab>("feed");
  const [hasNotifications] = useState(true);

  return (
    <div className="h-screen w-full flex flex-col bg-background">
      {/* Header */}
      <header className="px-4 py-3 border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl bg-foreground flex items-center justify-center cursor-pointer"
          >
            <span className="text-background font-bold text-base">P</span>
          </motion.div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">
              Pause
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            {hasNotifications && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full"
              />
            )}
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          {tab === "feed" && (
            <motion.div
              key="feed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              <Feed />
            </motion.div>
          )}
          {tab === "discover" && (
            <motion.div
              key="discover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="p-6"
            >
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Descobrir
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Explore conteudos em alta
              </p>
              <div className="grid grid-cols-2 gap-3">
                {["Tendencias", "Musica", "Danca", "Comedia", "Esportes", "Culinaria"].map(
                  (category, i) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="aspect-video bg-secondary rounded-xl flex items-center justify-center cursor-pointer hover:bg-secondary/80 transition-colors"
                    >
                      <span className="text-sm font-medium text-foreground">
                        {category}
                      </span>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}
          {tab === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <Upload />
            </motion.div>
          )}
          {tab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Profile />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom navigation */}
      <nav className="flex justify-around py-2 px-2 border-t border-border bg-background/95 backdrop-blur-sm">
        {[
          { id: "feed" as Tab, icon: Home, label: "Inicio" },
          { id: "discover" as Tab, icon: Compass, label: "Descobrir" },
          { id: "upload" as Tab, icon: PlusSquare, label: "Criar" },
          { id: "profile" as Tab, icon: User, label: "Perfil" },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = tab === item.id;
          const isCreate = item.id === "upload";
          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => setTab(item.id)}
              className={`flex flex-col h-auto gap-1 py-2 px-4 relative ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground/70"
              } ${isCreate ? "mx-1" : ""}`}
            >
              {isCreate ? (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-7 rounded-lg flex items-center justify-center ${
                    isActive ? "bg-accent" : "bg-foreground"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isActive ? "text-accent-foreground" : "text-background"
                    }`}
                    strokeWidth={2.5}
                  />
                </motion.div>
              ) : (
                <div className="relative">
                  <Icon
                    className={`w-6 h-6 transition-transform ${
                      isActive ? "scale-110" : ""
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"
                    />
                  )}
                </div>
              )}
              <span
                className={`text-[10px] font-medium ${
                  isCreate && !isActive ? "text-foreground" : ""
                }`}
              >
                {item.label}
              </span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
}
