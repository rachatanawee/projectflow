'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useState } from 'react'
import { toast } from 'sonner'
import { Loader2, GitBranch, Sparkles, Shield } from 'lucide-react'
import { mockAuth } from '@/lib/mock-data'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    
    try {
      // Mock authentication - accepts any credentials
      const result = await mockAuth.login(email, password)
      
      // Store mock token in localStorage
      localStorage.setItem('mock_token', result.token)
      localStorage.setItem('mock_user', JSON.stringify(result.user))
      
      toast.success('Login successful!')
      router.push('/en/projects')
    } catch (err) {
      setError('Login failed. Please try again.')
      toast.error('Login failed')
      setIsLoading(false)
    }
  }

  return (
    <div className={`flex min-h-screen ${isLoading ? 'cursor-wait' : ''}`}>
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-12 flex-col justify-between text-white">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-purple-500 p-2 rounded-lg">
              <GitBranch className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold">ProjectFlow</h1>
          </div>
          <h2 className="text-4xl font-bold mb-4 leading-tight">AI-Powered<br />Project Management</h2>
          <p className="text-lg text-slate-300 mb-12">
            Streamline your GitLab projects with intelligent task generation, cost tracking, and risk management
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-500/20 p-3 rounded-lg flex-shrink-0">
                <Sparkles className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">AI Task Generation</h3>
                <p className="text-slate-400 text-sm">Generate tasks, diagrams, and test scenarios with AI</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-purple-500/20 p-3 rounded-lg flex-shrink-0">
                <GitBranch className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">GitLab Integration</h3>
                <p className="text-slate-400 text-sm">Seamless sync with GitLab CE for issue tracking</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-purple-500/20 p-3 rounded-lg flex-shrink-0">
                <Shield className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Complete Visibility</h3>
                <p className="text-slate-400 text-sm">Track costs, risks, and requirements in one place</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm text-slate-400">
          © 2025 ProjectFlow. Prototype Version.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="bg-purple-500 p-2 rounded-lg">
              <GitBranch className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">ProjectFlow</h1>
          </div>

          <Card className="w-full border-0 shadow-xl">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl font-bold text-gray-900">Welcome Back</CardTitle>
              <CardDescription className="text-base text-gray-600">
                Sign in to your ProjectFlow account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </Label>
                  <Input 
                    id="email" 
                    type="email" 
                    name="email" 
                    placeholder="demo@projectflow.com" 
                    defaultValue="demo@projectflow.com"
                    required 
                    disabled={isLoading}
                    className="h-11 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password
                  </Label>
                  <Input 
                    id="password" 
                    type="password" 
                    name="password" 
                    placeholder="demo123"
                    defaultValue="demo123"
                    required 
                    disabled={isLoading}
                    className="h-11 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                <Button type="submit" className="w-full h-11 text-base bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-center text-gray-500 leading-relaxed">
                  🎨 <strong>Prototype Mode</strong> - Any email/password will work
                  <br />
                  This is a UI demonstration with mock data only
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
