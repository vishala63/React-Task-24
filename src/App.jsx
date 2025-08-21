import React from 'react'
import LoginForm from './components/LoginForm.jsx'
import './styles.css'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Login</h1>
      </header>

      <main className="app-main">
        <LoginForm />
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Demo</small>
      </footer>
    </div>
  )
}
