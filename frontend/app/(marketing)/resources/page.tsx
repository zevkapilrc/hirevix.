"use client";
import React from "react";
import Link from "next/link";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Section from "@/src/components/layout/Section";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";

const paths = [
  { name: "AI Engineer", level: "Advanced", desc: "Master prompt routing, vector search architecture, and LLM fine-tuning.", courses: "12 Modules", books: "3 Core Books" },
  { name: "Software Engineer", level: "Mid-Senior", desc: "Advanced systems engineering, design patterns, testing, and cloud deployment.", courses: "18 Modules", books: "4 Core Books" },
  { name: "ML Engineer", level: "Advanced", desc: "Data pipelines, deep neural networks, mathematical modelling, and model serving.", courses: "14 Modules", books: "5 Core Books" },
  { name: "Data Scientist", level: "Intermediate", desc: "Statistical validation, regression models, pandas, SQL scaling, and visualizations.", courses: "10 Modules", books: "2 Core Books" },
  { name: "Frontend Specialist", level: "Mid-Senior", desc: "Dynamic component architecture, performance optimization, and layout design systems.", courses: "15 Modules", books: "3 Core Books" },
  { name: "Backend Architect", level: "Senior", desc: "Distributed databases, system orchestration, scalability, caching, and rate limiting.", courses: "20 Modules", books: "4 Core Books" }
];

const articles = [
  { title: "Mastering the STAR Interview Format", date: "July 10, 2026", cat: "Interview Practice", desc: "How to draft high-performance behavioral responses that score highest with hiring managers." },
  { title: "Optimizing Resumes for Workday ATS", date: "June 28, 2026", cat: "Resume Tips", desc: "The formatting secrets to skip automatic filters and go direct to recruiters." },
  { title: "Negotiating Equity Packages in Scaleups", date: "June 15, 2026", cat: "Negotiation Guide", desc: "Understanding stock parameters, vests, triggers, and negotiation leverage models." }
];

export default function ResourcesPage() {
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

        <div className="section-container relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-6 animate-fade-up">
          <Badge variant="burgundy">Career Learning Hub</Badge>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary tracking-tight leading-none">
            Expert growth paths <br/>
            <span className="text-gradient">& knowledge.</span>
          </h1>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
            Acquire targeted skills required to pass screens and clear coding loops with systematic, curated syllabus timelines.
          </p>
        </div>
      </section>

      {/* Learning Paths */}
      <Section label="Curated Syllabus Timelines">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {paths.map((p, i) => (
            <Card key={i} className="glass p-6 flex flex-col justify-between" hoverEffect>
              <div>
                <div className="flex justify-between items-center mb-4">
                  <Badge variant="burgundy">{p.level}</Badge>
                  <span className="text-xs text-text-muted">{p.courses}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-2">
                  {p.name} Roadmap
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {p.desc}
                </p>
              </div>
              <div className="divider-gradient my-4" />
              <div className="flex justify-between items-center">
                <span className="text-nano font-semibold text-text-muted">{p.books} included</span>
                <Button size="sm" variant="outline">Start path</Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Articles / Insights */}
      <Section label="Latest Career Insights" dark>
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((item, idx) => (
            <Card key={idx} className="glass p-6 flex flex-col justify-between" hoverEffect>
              <div>
                <div className="flex justify-between items-center mb-4">
                  <Badge variant="outline">{item.cat}</Badge>
                  <span className="text-nano text-text-muted font-numbers">{item.date}</span>
                </div>
                <h4 className="font-heading text-base font-bold text-text-primary mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>
              <Link 
                href="/resources" 
                className="text-xs font-bold text-burgundy-light hover:text-text-primary transition-colors flex items-center gap-1.5"
                style={{ textDecoration: "none" }}
              >
                Read Article
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
