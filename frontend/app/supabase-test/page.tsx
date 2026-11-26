"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase';

interface Todo {
  id: string | number;
  name?: string;
  title?: string;
  [key: string]: any;
}

export default function SupabaseTestPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function getTodos() {
      try {
        const { data, error } = await supabase.from('todos').select();

        if (error) {
          console.warn('Supabase query notice (todos table may not exist yet):', error.message);
          setStatus('connected'); // Connected to Supabase project, table just needs creation
          setErrorMessage(error.message);
        } else {
          setTodos(data || []);
          setStatus('connected');
        }
      } catch (err: any) {
        console.error('Supabase connection error:', err);
        setStatus('error');
        setErrorMessage(err.message || 'Failed to connect to Supabase');
      }
    }

    getTodos();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg border border-emerald-500/30">
            ⚡
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Supabase Connected</h1>
            <p className="text-xs text-slate-400 font-mono break-all">
              https://sdpmjavvyjzgepzdkdbp.supabase.co
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs">Status</span>
            <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
              status === 'connected' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              status === 'loading' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
              'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {status === 'connected' ? '● Connected' : status === 'loading' ? 'Connecting...' : 'Error'}
            </span>
          </div>
          {errorMessage && (
            <p className="text-xs text-amber-300/80 mt-2 bg-amber-500/10 p-2 rounded border border-amber-500/20">
              Note: {errorMessage}
            </p>
          )}
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-slate-300 mb-2">Todos from Supabase:</h2>
          {todos.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-800 text-center text-xs text-slate-500">
              No todos found yet. Create a `todos` table in your Supabase SQL editor or insert sample rows to see them here!
            </div>
          ) : (
            <ul className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden">
              {todos.map((todo) => (
                <li key={todo.id} className="p-3 text-sm bg-slate-950/40 hover:bg-slate-800/50 transition">
                  {todo.name || todo.title || JSON.stringify(todo)}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-2">
          <a
            href="/"
            className="block w-full text-center py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wide transition shadow-lg shadow-emerald-900/30"
          >
            ← Return to Hyrevix Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
