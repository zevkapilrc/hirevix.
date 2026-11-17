"use client";

import { useState, useEffect } from 'react';
import { supabase } from './utils/supabase';

export default function App() {
  const [todos, setTodos] = useState<any[]>([]);

  useEffect(() => {
    async function getTodos() {
      const { data: todos, error } = await supabase.from('todos').select();

      if (error) {
        console.error('Error fetching todos:', error);
      }
      if (todos) {
        setTodos(todos);
      }
    }

    getTodos();
  }, []);

  return (
    <ul>
      {todos.map((todo: any) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}
