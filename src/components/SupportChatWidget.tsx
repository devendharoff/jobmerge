'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, 
  X, 
  Send, 
  ShieldCheck, 
  Bot, 
  User, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  Headphones
} from 'lucide-react';
import { sanitizeInput } from '../utils/security';
import { WaterButton } from './ui/WaterButton';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actionLink?: {
    label: string;
    url: string;
  };
}

export default function SupportChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hi there! 👋 Welcome to JobMerge Support. How can we help you today with your job search, resume scoring, or account?',
      timestamp: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    { label: '💳 Refund Policy', key: 'refund' },
    { label: '📄 ATS Resume Help', key: 'resume' },
    { label: '🔒 Data Privacy', key: 'privacy' },
    { label: '✉️ Human Support', key: 'human' },
  ];

  const handleQuickPrompt = (key: string) => {
    let userText = '';
    let botReply: ChatMessage;

    if (key === 'refund') {
      userText = 'What is your refund and cancellation policy?';
      botReply = {
        id: Date.now().toString(),
        sender: 'bot',
        text: 'We offer a 100% 7-day money-back guarantee on all subscriptions! You can cancel anytime with one click in Account Settings or submit a refund request to billing@jobmerge.ai.',
        timestamp: 'Just now',
        actionLink: { label: 'View Full Refund Policy', url: '/refund-policy' },
      };
    } else if (key === 'resume') {
      userText = 'How does the AI Resume Scanner work?';
      botReply = {
        id: Date.now().toString(),
        sender: 'bot',
        text: 'Our ATS scanner evaluates keyword density, formatting, and role alignment based on actual Workday & Greenhouse parsing models to give you a score from 0-100.',
        timestamp: 'Just now',
      };
    } else if (key === 'privacy') {
      userText = 'Is my resume and candidate data safe?';
      botReply = {
        id: Date.now().toString(),
        sender: 'bot',
        text: 'Yes! We enforce strict GDPR and CCPA compliance. All uploads are encrypted with AES-256 and TLS 1.3, and we NEVER sell candidate data to advertising brokers.',
        timestamp: 'Just now',
        actionLink: { label: 'Read Privacy Policy', url: '/privacy' },
      };
    } else {
      userText = 'I need to reach a human support engineer.';
      botReply = {
        id: Date.now().toString(),
        sender: 'bot',
        text: 'Our engineering and billing team is available 24/7. You can submit a priority ticket via our contact desk or email support@jobmerge.ai.',
        timestamp: 'Just now',
        actionLink: { label: 'Open Support Desk', url: '/contact' },
      };
    }

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString() + '-user', sender: 'user', text: userText, timestamp: 'Just now' },
    ]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, botReply]);
    }, 600);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeInput(inputValue.trim());
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: clean,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Thank you for reaching out! Our team has received your inquiry. For priority tickets, you can also email us directly at support@jobmerge.ai or check our Contact Desk.";
      let actionLink: { label: string; url: string } | undefined = {
        label: 'Open Help Desk',
        url: '/contact',
      };

      const lower = clean.toLowerCase();
      if (lower.includes('refund') || lower.includes('cancel') || lower.includes('money')) {
        replyText = "We offer a 7-day money-back satisfaction guarantee! You can self-cancel anytime or request a full refund within 7 days.";
        actionLink = { label: 'Refund Policy', url: '/refund-policy' };
      } else if (lower.includes('privacy') || lower.includes('data') || lower.includes('security') || lower.includes('gdpr')) {
        replyText = "JobMerge is GDPR and CCPA compliant. Your resumes and account data are encrypted and never shared with third-party advertisers.";
        actionLink = { label: 'Privacy Policy', url: '/privacy' };
      } else if (lower.includes('terms') || lower.includes('pricing') || lower.includes('cost')) {
        replyText = "Check out our full Terms of Service and pricing guidelines for details on subscriptions, fair usage, and platform access.";
        actionLink = { label: 'Terms of Service', url: '/terms' };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: replyText,
          timestamp: 'Just now',
          actionLink,
        },
      ]);
    }, 700);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <WaterButton
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#353df6] hover:bg-[#252ccb] text-white rounded-full shadow-2xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer font-bold text-xs"
          aria-label="Open Customer Support Chat"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <MessageSquare className="w-4 h-4" />
          <span>Support Desk</span>
        </WaterButton>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-white rounded-2xl shadow-2xl border border-gray-200/90 flex flex-col overflow-hidden animate-fade-in font-sans">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#353df6] to-indigo-700 text-white p-4 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-indigo-700 rounded-full" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm leading-tight">JobMerge Support</h3>
                <p className="text-[11px] text-indigo-100 flex items-center gap-1">
                  <span>Online</span>
                  <span>•</span>
                  <span>Typically replies in 5m</span>
                </p>
              </div>
            </div>

            <WaterButton
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </WaterButton>
          </div>

          {/* Quick Action Badges */}
          <div className="p-2.5 bg-gray-50/80 border-b border-gray-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {quickPrompts.map((q) => (
              <WaterButton
                key={q.key}
                type="button"
                onClick={() => handleQuickPrompt(q.key)}
                className="px-2.5 py-1 bg-white hover:bg-indigo-50 hover:text-indigo-600 text-gray-700 border border-gray-200 rounded-lg text-[11px] font-bold whitespace-nowrap shadow-2xs transition-colors cursor-pointer"
              >
                {q.label}
              </WaterButton>
            ))}
          </div>

          {/* Messages Container */}
          <div data-lenis-prevent className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#fafbfc]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] rounded-2xl p-3 text-xs leading-relaxed font-medium ${
                    m.sender === 'user'
                      ? 'bg-[#353df6] text-white rounded-tr-xs shadow-xs'
                      : 'bg-white border border-gray-200/80 text-gray-800 rounded-tl-xs shadow-2xs'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.actionLink && (
                    <div className="mt-2.5 pt-2 border-t border-gray-100">
                      <Link
                        href={m.actionLink.url}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 underline"
                      >
                        <span>{m.actionLink.label}</span>
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                  <span
                    className={`block mt-1 text-[9px] ${
                      m.sender === 'user' ? 'text-indigo-200 text-right' : 'text-gray-400'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 font-bold">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-gray-200/80 rounded-2xl p-3 shadow-2xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 bg-gray-50 border border-gray-200/80 rounded-xl px-3.5 py-2 text-xs font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <WaterButton
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 bg-[#353df6] hover:bg-[#252ccb] disabled:opacity-40 text-white rounded-xl transition-all cursor-pointer shadow-xs"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </WaterButton>
          </form>
        </div>
      )}
    </div>
  );
}
