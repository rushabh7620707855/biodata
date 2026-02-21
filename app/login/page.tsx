'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AuthForm, { type AuthFormValues } from '@/components/AuthForm'
import { createClient } from '@/lib/supabase/client'
import { useUserStore } from '@/store/useUserStore'

export default function LoginPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const setUser = useUserStore((s) => s.setUser)

  async function handleLogin(values: AuthFormValues) {
    setError('')
    setLoading(true)

    const supabase = createClient()

    const { data: authData, error: loginError } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    })

    if (loginError || !authData.user) {
      const msg = loginError?.message ?? 'Login failed. Please try again.'
      setError(msg)
      setLoading(false)
      setTimeout(() => setError(''), 2000)
      return
    }

    // Fetch profile + credits from public.users
    const { data: profile } = await supabase
      .from('users')
      .select('full_name, credits')
      .eq('id', authData.user.id)
      .single()

    if (profile) {
      setUser({
        userId: authData.user.id,
        email: authData.user.email ?? '',
        fullName: profile.full_name,
        credits: profile.credits,
      })
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          {/* Logo */}
          <div className="mb-6 text-center">
            <span className="text-3xl">📋</span>
            <h1 className="mt-2 text-2xl font-bold text-gray-900">BioData Builder</h1>
            <p className="mt-1 text-sm text-gray-500">Sign in to continue</p>
          </div>

          <AuthForm
            mode="login"
            onSubmit={handleLogin}
            error={error}
            loading={loading}
          />

          <p className="mt-5 text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-semibold text-indigo-600 hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
