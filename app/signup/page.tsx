'use client'

import { useState } from 'react'
import Link from 'next/link'
import AuthForm, { type AuthFormValues } from '@/components/AuthForm'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [verifyMessage, setVerifyMessage] = useState(false)

  function showErrorBriefly(msg: string) {
    setError(msg)
    setTimeout(() => setError(''), 2000)
  }

  async function handleSignup(values: AuthFormValues) {
    setError('')
    setLoading(true)

    const supabase = createClient()

    const { error: signupError } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.full_name ?? '',
        },
      },
    })

    setLoading(false)

    if (signupError) {
      showErrorBriefly(signupError.message)
      return
    }

    // Show email verification prompt — Supabase sends a confirmation email
    setVerifyMessage(true)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          {/* Logo */}
          <div className="mb-6 text-center">
            <span className="text-3xl">📋</span>
            <h1 className="mt-2 text-2xl font-bold text-gray-900">BioData Builder</h1>
            <p className="mt-1 text-sm text-gray-500">
              Create your account — get 50 free credits
            </p>
          </div>

          {verifyMessage ? (
            /* Email verification notice */
            <div className="rounded-xl bg-indigo-50 p-6 text-center ring-1 ring-indigo-100">
              <div className="text-4xl mb-3">📧</div>
              <h2 className="text-lg font-semibold text-indigo-900">Check your email</h2>
              <p className="mt-2 text-sm text-indigo-700">
                We sent a confirmation link to your email address.
                Please verify it to activate your account and claim your{' '}
                <strong>50 free credits</strong>.
              </p>
              <Link
                href="/login"
                className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Go to Sign In
              </Link>
            </div>
          ) : (
            <>
              <AuthForm
                mode="signup"
                onSubmit={handleSignup}
                error={error}
                loading={loading}
              />

              <p className="mt-5 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-indigo-600 hover:underline">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
