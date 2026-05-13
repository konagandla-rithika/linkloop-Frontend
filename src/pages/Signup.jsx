import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: POST /api/auth/register — verify email flow if required
    navigate('/chat')
  }

  return (
    <div className="flex min-h-dvh flex-col bg-ll-bg">
      <Navbar variant="auth" />
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-ll-border bg-ll-surface/80 p-8 shadow-2xl backdrop-blur">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
            Create your LinkLoop account
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Dummy signup for now — wire your API when ready.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Display name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-ll-border bg-ll-bg px-4 py-3 text-slate-100 placeholder:text-slate-500 transition focus:border-ll-accent/60 focus:outline-none focus:ring-2 focus:ring-ll-accent/30"
                placeholder="Alex Rivera"
              />
            </div>
            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-ll-border bg-ll-bg px-4 py-3 text-slate-100 placeholder:text-slate-500 transition focus:border-ll-accent/60 focus:outline-none focus:ring-2 focus:ring-ll-accent/30"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-ll-border bg-ll-bg px-4 py-3 text-slate-100 placeholder:text-slate-500 transition focus:border-ll-accent/60 focus:outline-none focus:ring-2 focus:ring-ll-accent/30"
                placeholder="At least 8 characters"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-ll-accent py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-ll-accent-hover hover:shadow-xl"
            >
              Create account
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-ll-accent hover:text-indigo-300"
            >
              Log in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
