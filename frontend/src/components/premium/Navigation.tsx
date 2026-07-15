"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Search, Bell, User, ChevronDown, 
  Sparkles, FileText, Briefcase, MessageSquare, 
  TrendingUp, MapPin, BookOpen, Brain, BarChart3 
} from "lucide-react";
import { PremiumButton } from "./Button";
import { dropdownMenu } from "@/src/lib/animations/framer-variants";

const navItems = [
  { name: "Resume Forge", icon: FileText, href: "/resume" },
  { name: "Career Radar", icon: Briefcase, href: "/career" },
  { name: "Interview Arena", icon: MessageSquare, href: "/interview" },
  { name: "Growth Path", icon: TrendingUp, href: "/growth" },
  { name: "Job Matches", icon: MapPin, href: "/jobs" },
  { name: "Learning Path", icon: BookOpen, href: "/learning" },
  { name: "Skill DNA", icon: Brain, href: "/skills" },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
];

export function PremiumNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`
        fixed top-0 left-0 right-0 z-[var(--z-sticky)]
        transition-all duration-500
        ${isScrolled 
          ? "bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]" 
          : "bg-transparent border-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center shadow-[var(--shadow-burgundy)]">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <motion.div
                className="absolute inset-0 rounded-xl bg-[var(--color-burgundy)]/30 blur-xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-white)] font-display tracking-tight">
                HIREVIX
              </h1>
              <p className="text-[10px] text-[var(--color-white-muted)] uppercase tracking-widest font-semibold">
                AI Career Intelligence
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative group px-4 py-2"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-white-muted)] group-hover:text-[var(--color-white)] transition-colors">
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </div>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex w-10 h-10 items-center justify-center rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
            >
              <Search className="w-4 h-4" />
            </motion.button>

            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex w-10 h-10 items-center justify-center rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--color-burgundy)] rounded-full" />
            </motion.button>

            {/* Profile Dropdown */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--glass-bg)]/80 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <ChevronDown className={`w-4 h-4 text-[var(--color-white-muted)] transition-transform ${isProfileOpen ? "rotate-180" : ""}`} />
              </motion.button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    variants={dropdownMenu}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="absolute right-0 mt-2 w-56 rounded-xl bg-[var(--color-black-elevated)] border border-[var(--glass-border)] shadow-[var(--shadow-2xl)] overflow-hidden"
                  >
                    <div className="p-4 border-b border-[var(--glass-border)]">
                      <p className="text-sm font-semibold text-[var(--color-white)]">John Doe</p>
                      <p className="text-xs text-[var(--color-white-muted)]">john@example.com</p>
                    </div>
                    <div className="p-2">
                      {["Profile", "Settings", "Billing", "Help"].map((item) => (
                        <button
                          key={item}
                          className="w-full px-3 py-2 text-left text-sm text-[var(--color-white-muted)] hover:text-[var(--color-white)] hover:bg-[var(--glass-bg)] rounded-lg transition-colors"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                    <div className="p-2 border-t border-[var(--glass-border)]">
                      <button className="w-full px-3 py-2 text-left text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white)]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[var(--glass-border)] bg-[var(--color-black)]/95 backdrop-blur-[var(--glass-blur-strong)]"
          >
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--color-white-muted)] hover:text-[var(--color-white)] hover:bg-[var(--glass-bg)] transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
