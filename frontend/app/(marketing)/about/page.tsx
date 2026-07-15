"use client";
import React from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Section from "@/src/components/layout/Section";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import MissionVisual from "@/src/components/visuals/MissionVisual";
import { ArrowRight, Shield, Zap as ZapIcon, Globe, Sparkles, Lock, Database } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-noise min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 30%, rgba(107, 18, 56, 0.12), transparent 60%)",
            zIndex: 0,
          }}
        />

        <div className="section-container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start gap-6 text-left">
            <Badge variant="burgundy">Company Mission</Badge>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary tracking-tight leading-none">
              Orchestrating career <br/>
              <span className="text-gradient">intelligence.</span>
            </h1>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
              Hirevix is built by senior engineers, product designers, and recruiters who believe traditional candidate mapping tools are broken.
            </p>
            <div className="flex gap-3">
              <Button variant="primary" rightIcon={<ArrowRight size={14} />}>Our Story</Button>
              <Button variant="secondary">Join the Team</Button>
            </div>
          </div>
          <div className="flex justify-center">
            <MissionVisual className="w-full max-w-[480px]" />
          </div>
        </div>
      </section>

      {/* Story / Mission Grid */}
      <Section label="Founding Trajectory">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="flex flex-col gap-4 text-left">
            <h3 className="font-heading text-2xl font-bold text-text-primary">
              Why we built Hirevix
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              We realized job seeker interfaces were structured around ancient resume metrics. Resume screeners parsed files with poor regex rules, mock interviews was expensive, and skill tracking was manual.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Hirevix was born as a unified Career Operating System. A central ecosystem where one resume parsing action generates all requirements needed to map growth loops.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="glass p-6 text-center" hoverEffect={false}>
              <span className="text-3xl font-bold text-text-primary font-numbers">99.2%</span>
              <span className="text-nano text-text-muted uppercase tracking-wider block mt-2">Parser Accuracy</span>
            </Card>
            <Card className="glass p-6 text-center" hoverEffect={false}>
              <span className="text-3xl font-bold text-text-primary font-numbers">12M+</span>
              <span className="text-nano text-text-muted uppercase tracking-wider block mt-2">API Requests</span>
            </Card>
            <Card className="glass p-6 text-center" hoverEffect={false}>
              <span className="text-3xl font-bold text-text-primary font-numbers">2026</span>
              <span className="text-nano text-text-muted uppercase tracking-wider block mt-2">Launched Globally</span>
            </Card>
            <Card className="glass p-6 text-center" hoverEffect={false}>
              <span className="text-3xl font-bold text-text-primary font-numbers">50K+</span>
              <span className="text-nano text-text-muted uppercase tracking-wider block mt-2">Active Users</span>
            </Card>
          </div>
        </div>
      </Section>

      {/* Technology & Security */}
      <Section label="Security & Infrastructure" dark>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="glass p-8 hover-lift" hoverEffect>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-burgundy-muted border border-burgundy/20 mb-5">
              <Database size={20} className="text-burgundy-light" />
            </div>
            <h4 className="font-heading text-lg font-bold text-text-primary mb-2">Google Gemini Integration</h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              All intelligence models are powered by private Gemini API architectures, ensuring high contextual relevance.
            </p>
          </Card>
          <Card className="glass p-8 hover-lift" hoverEffect>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-burgundy-muted border border-burgundy/20 mb-5">
              <Lock size={20} className="text-burgundy-light" />
            </div>
            <h4 className="font-heading text-lg font-bold text-text-primary mb-2">Enterprise Encryption</h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              Data is stored using database encryption protocols (AES-256), isolating candidate profiles cleanly.
            </p>
          </Card>
          <Card className="glass p-8 hover-lift" hoverEffect>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-burgundy-muted border border-burgundy/20 mb-5">
              <Shield size={20} className="text-burgundy-light" />
            </div>
            <h4 className="font-heading text-lg font-bold text-text-primary mb-2">Data Privacy First</h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              We never sell candidate metrics. Your profile and uploads are never used to train public models.
            </p>
          </Card>
        </div>
      </Section>

      {/* Contact Section */}
      <Section label="Contact Information" id="contact">
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">
          <div className="flex flex-col gap-6 text-left">
            <h3 className="font-heading text-2xl font-bold text-text-primary">Get in Touch</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Have inquiries about integrations, custom pricing, enterprise scopes, or support tickets? Drop us a line.
            </p>
            <div className="flex flex-col gap-2 font-mono text-xs text-text-muted">
              <div>Email: support@hirevix.com</div>
              <div>Office: San Francisco, CA / London, UK</div>
            </div>
          </div>

          <Card className="glass p-6" hoverEffect={false}>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <Input label="Name" placeholder="Alex Rivera" />
              <Input label="Email" placeholder="alex@gmail.com" type="email" />
              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-xs font-semibold text-text-secondary tracking-wide">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 outline-none bg-surface-3 border border-border-dark text-text-primary focus:border-burgundy focus:ring-2 focus:ring-burgundy-glow focus:bg-surface-4"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
