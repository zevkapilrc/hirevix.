"use client";
import React, { useState } from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Section from "@/src/components/layout/Section";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Accordion } from "@/src/components/ui/Accordion";
import { CheckCircle2, Sparkles, ArrowRight, Shield, Zap, Globe } from "lucide-react";
import PricingVisual from "@/src/components/visuals/PricingVisual";

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Free",
      price: "₹0",
      desc: "Essentials to get parsed",
      features: [
        "1 Resume parsing upload",
        "Basic ATS keyword report",
        "1 Standard AI interview mock",
        "Standard templates gallery"
      ],
      cta: "Get Started Free",
      popular: false,
      variant: "outline" as const
    },
    {
      name: "Pro",
      price: billingPeriod === "monthly" ? "₹49" : "₹39",
      period: "/ mo",
      desc: "For serious job seekers",
      features: [
        "Unlimited resume scans",
        "AI Rewrite suggestions",
        "5 Voice mock interviews / mo",
        "Skill DNA radar profile",
        "Salary prediction insights",
        "Job matching recommendations"
      ],
      cta: "Upgrade to Pro",
      popular: true,
      variant: "primary" as const
    },
    {
      name: "Premium",
      price: billingPeriod === "monthly" ? "₹99" : "₹79",
      period: "/ mo",
      desc: "Complete career autopilot",
      features: [
        "Everything in Pro",
        "Unlimited Voice mock interviews",
        "24/7 AI Career Coach Chat",
        "Personalized learning roadmaps",
        "Priority recruiter applications",
        "Direct recruiter outreach tools"
      ],
      cta: "Go Unlimited Premium",
      popular: false,
      variant: "outline" as const
    }
  ];

  return (
    <div className="bg-surface-0 min-h-screen text-text-primary">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 50% 30%, rgba(122,27,62,0.12), transparent 60%)" }}
        />

        <div className="section-container relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-6 animate-fade-up">
          <Badge variant="burgundy" dot>Predictable Investment</Badge>
          <h1
            className="font-heading font-black text-text-primary tracking-tight leading-none"
            style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
          >
            Elite career growth <br />
            <span className="text-gradient">simplified.</span>
          </h1>
          <p className="text-body text-text-secondary leading-relaxed max-w-xl">
            Choose a plan tailored to optimize your candidate credentials and secure your target placement rates.
          </p>

          {/* Billing Switcher */}
          <div className="flex items-center gap-1 p-1 bg-surface-2 rounded-full border border-border-dark mt-4">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-5 py-2 text-xs font-bold uppercase rounded-full transition-all duration-200 cursor-pointer
                ${billingPeriod === "monthly" ? "bg-burgundy text-white shadow-glow" : "text-text-muted hover:text-text-primary bg-transparent"}
              `}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-5 py-2 text-xs font-bold uppercase rounded-full transition-all duration-200 cursor-pointer
                ${billingPeriod === "yearly" ? "bg-burgundy text-white shadow-glow" : "text-text-muted hover:text-text-primary bg-transparent"}
              `}
            >
              Yearly <span className="text-burgundy-light">−20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Visual */}
      <div className="section-container mb-8 flex justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-burgundy/5 to-transparent rounded-[24px]" />
          <PricingVisual className="relative z-10" />
        </div>
      </div>

      {/* Pricing Grid */}
      <Section id="pricing">
        <div className="grid md:grid-cols-3 gap-6 items-stretch mb-16">
          {plans.map((plan, i) => (
            <Card
              key={i}
              className={`p-8 flex flex-col justify-between relative
                ${plan.popular ? "!border-burgundy/40 shadow-glow" : ""}
              `}
              hoverEffect
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="burgundy" dot>
                    <Sparkles size={10} className="mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <div>
                <h3 className="font-heading text-xl font-bold text-text-primary mb-1">{plan.name}</h3>
                <p className="text-body-sm text-text-muted mb-6">{plan.desc}</p>

                <div className="flex items-baseline mb-6">
                  <span className="text-4xl md:text-5xl font-black text-text-primary font-numbers">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-body-sm text-text-muted ml-1 font-medium">{plan.period}</span>
                  )}
                </div>

                <div className="divider-gradient mb-6" />

                <ul className="flex flex-col gap-3.5 mb-8">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={14} className="text-burgundy-light mt-0.5 shrink-0" />
                      <span className="text-body-sm text-text-secondary leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={plan.variant}
                className="w-full mt-auto"
                rightIcon={<ArrowRight size={14} />}
                onClick={() => window.location.href = "/login"}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section label="Pricing FAQ" dark>
        <div className="max-w-2xl mx-auto">
          <Accordion
            items={[
              {
                id: "pfaq-1",
                title: "Can I cancel my subscription at any time?",
                content: "Yes, absolutely. You can upgrade, downgrade, or cancel your Pro/Premium plan at any time through your Profile Settings dashboard.",
              },
              {
                id: "pfaq-2",
                title: "Is there a refund policy?",
                content: "We offer a 7-day money-back guarantee for subscriptions if the platform analytics models didn't add value to your interview loops or resume screens.",
              },
              {
                id: "pfaq-3",
                title: "How do you calculate regional pricing currencies?",
                content: "Our plans are optimized dynamically based on your locale, offering local currency equivalent conversions directly on billing integrations.",
              },
            ]}
          />
        </div>
      </Section>

      <Footer />
    </div>
  );
}