"use client";
import React, { useState } from "react";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";

export default function AICoachPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello Alex. I have loaded your resume context (Senior Frontend Engineer) and target trajectory (Principal Architect). How can I assist you with mock prep or negotiation tactics today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Mocked context-aware responses
      let reply = "I can guide you on that. Based on your Next.js and TypeScript background, let's prepare key architect points.";
      if (userText.toLowerCase().includes("salary") || userText.toLowerCase().includes("negotiate")) {
        reply = "When negotiating Principal rates, focus on system impact. Highlight how you scaled Lighthouse metrics by 24% and state your range as $160k - $185k based on current remote contractor trends.";
      } else if (userText.toLowerCase().includes("interview")) {
        reply = "For your technical mock interview loop, focus on explaining micro-frontend coordination. Be ready to explain global state sync systems cleanly.";
      }
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto h-[calc(100vh-180px)] animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold text-text-primary">AI Career Coach</h1>
        <p className="text-sm text-text-secondary">Instant Gemini advice customized to your resume details, goals, and training progress.</p>
      </div>

      <Card className="glass flex-1 flex flex-col justify-between overflow-hidden" hoverEffect={false}>
        {/* Message logs */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
          {messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div 
                key={idx} 
                className={`flex flex-col gap-1 max-w-[80%] 
                  ${isUser ? "ml-auto items-end" : "mr-auto items-start"}
                `}
              >
                <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">
                  {isUser ? "You" : "Coach"}
                </span>
                <div 
                  className={`p-4 rounded-2xl text-xs leading-relaxed font-medium
                    ${isUser 
                      ? "bg-burgundy text-white rounded-tr-none" 
                      : "bg-surface-3 border border-border-dark text-text-secondary rounded-tl-none"}
                  `}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex flex-col gap-1 max-w-[80%] mr-auto items-start animate-pulse">
              <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">Coach</span>
              <div className="p-4 rounded-2xl text-xs bg-surface-3 border border-border-dark text-text-muted rounded-tl-none">
                Coach is thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input form */}
        <form onSubmit={sendMessage} className="p-4 border-t border-border-dark bg-surface-1 flex gap-3">
          <Input
            placeholder="Ask about salary, mock interviews, or resume optimization..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button type="submit" variant="primary" className="h-full">
            Send
          </Button>
        </form>
      </Card>
    </div>
  );
}
