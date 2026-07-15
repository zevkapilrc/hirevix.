"use client";
import React, { useState } from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Section from "@/src/components/layout/Section";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Search, Grid3X3, LayoutGrid, Sparkles } from "lucide-react";

const categories = ["All", "Resume", "Cover Letter", "Portfolio", "LinkedIn", "Email", "SOP"];
const filterTags = ["Engineering", "Product", "Design", "Marketing", "Sales", "Executive"];

const templateList = [
  { id: 1, name: "Executive Burgundy", cat: "Resume", tag: "Executive", matches: "98% ATS Match", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&auto=format&fit=crop&q=80" },
  { id: 2, name: "Minimalist Slate", cat: "Resume", tag: "Design", matches: "96% ATS Match", image: "https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?w=500&auto=format&fit=crop&q=80" },
  { id: 3, name: "Linear Clean", cat: "Resume", tag: "Engineering", matches: "99% ATS Match", image: "https://images.unsplash.com/photo-1590608897129-79da98d15969?w=500&auto=format&fit=crop&q=80" },
  { id: 4, name: "Editorial Prestige", cat: "Resume", tag: "Product", matches: "95% ATS Match", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80" },
  { id: 5, name: "Executive Cover", cat: "Cover Letter", tag: "Executive", matches: "97% Match", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&auto=format&fit=crop&q=80" },
  { id: 6, name: "Designer Frame", cat: "Portfolio", tag: "Design", matches: "Visual Grid", image: "https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?w=500&auto=format&fit=crop&q=80" },
  { id: 7, name: "Outbound Growth", cat: "Email", tag: "Sales", matches: "Cold Pitch", image: "https://images.unsplash.com/photo-1590608897129-79da98d15969?w=500&auto=format&fit=crop&q=80" },
  { id: 8, name: "Academic Statement", cat: "SOP", tag: "Engineering", matches: "94% Match", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80" }
];

export default function TemplatesPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = templateList.filter((item) => {
    const matchesCat = selectedCat === "All" || item.cat === selectedCat;
    const matchesTag = selectedTag === "All" || item.tag === selectedTag;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesTag && matchesSearch;
  });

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
          <Badge variant="burgundy">Premium Layout Assets</Badge>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary tracking-tight leading-none">
            Document design <br/>
            <span className="text-gradient">redefined.</span>
          </h1>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-xl">
            Clean ratios, typography alignment, and visual grids tested against enterprise parsing filters to ensure high screening conversion rates.
          </p>
        </div>
      </section>

      {/* Filters & Grid */}
      <Section id="gallery">
        <div className="flex flex-col gap-6 mb-12">
          {/* Category Pill Container */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-border-dark">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-200 whitespace-nowrap
                  ${selectedCat === cat ? "bg-burgundy text-white" : "text-text-muted hover:text-text-primary"}
                `}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            {/* Search Input */}
            <div className="w-full md:max-w-sm">
              <div className="relative">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search layouts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full py-2.5 pl-9 pr-4 rounded-xl text-sm font-medium bg-surface-3 border border-border-dark text-text-primary placeholder:text-text-faint outline-none focus:border-burgundy/50 focus:ring-2 focus:ring-burgundy-glow transition-all"
                />
              </div>
            </div>

            {/* Tag Selection */}
            <div className="flex gap-2 items-center">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-1">Discipline:</span>
                <button
                  onClick={() => setSelectedTag("All")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200
                    ${selectedTag === "All" ? "bg-burgundy-muted text-text-primary border border-burgundy/20" : "text-text-muted hover:text-text-primary bg-surface-3 border border-transparent"}
                  `}
                >
                  All
                </button>
                {filterTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200
                      ${selectedTag === tag ? "bg-burgundy-muted text-text-primary border border-burgundy/20" : "text-text-muted hover:text-text-primary bg-surface-3 border border-transparent"}
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Grid toggle */}
              <div className="flex gap-1 p-0.5 rounded-lg bg-surface-3 border border-border-dark ml-4">
                <button className="p-1.5 rounded-md bg-burgundy-muted text-burgundy-light"><Grid3X3 size={12} /></button>
                <button className="p-1.5 rounded-md text-text-muted hover:text-text-primary"><LayoutGrid size={12} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Template Cards */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-scale-in">
            {filtered.map((item) => (
              <Card key={item.id} className="glass group overflow-hidden" hoverEffect>
                <div className="h-64 relative bg-surface-3 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
                    <Button variant="primary" size="sm" className="w-full">
                      <Sparkles size={10} className="mr-1.5" />
                      Preview Design
                    </Button>
                  </div>
                  {/* Subtle border accent */}
                  <div className="absolute inset-0 border border-white/0 group-hover:border-burgundy/20 rounded-[inherit] transition-all duration-400" />
                </div>
                <div className="p-4 border-t border-border-dark flex justify-between items-center bg-surface-1">
                  <div>
                    <h4 className="font-heading font-bold text-sm text-text-primary">{item.name}</h4>
                    <span className="text-nano text-text-muted mt-0.5 block">{item.cat} · {item.tag}</span>
                  </div>
                  <Badge variant="success" size="sm">{item.matches}</Badge>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-sm text-text-muted">No templates match selected criteria.</p>
          </div>
        )}
      </Section>

      <Footer />
    </div>
  );
}
