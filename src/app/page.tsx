'use client'

import { useState } from 'react'
import TodoList from '@/components/todo-list'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <TodoList />
    </main>
  )
}
