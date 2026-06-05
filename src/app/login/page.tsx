'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.email, formData.password, formData.name);
      }
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md relative z-10"
      >
        <div className="rounded-2xl bg-black border border-primary/20 p-8 backdrop-blur-sm">
          {/* Header */}
          <motion.div variants={itemVariants} custom={0} className="mb-8">
            <Link href="/">
              <h1 className="text-3xl font-bold text-primary mb-2 hover:text-primary/80 transition-colors">
                Prisma
              </h1>
            </Link>
            <p className="text-primary/60 text-sm">
              {isLogin ? 'Sign in to your collaboration workspace' : 'Join our creative network'}
            </p>
          </motion.div>

          {/* Error */}
          {error && (
            <motion.div
              variants={itemVariants}
              custom={1}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <motion.div variants={itemVariants} custom={error ? 2 : 1}>
                <label className="block text-xs font-medium text-primary/70 mb-2.5 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                  placeholder="Your name"
                  required={!isLogin}
                />
              </motion.div>
            )}

            <motion.div variants={itemVariants} custom={error ? 2 : 1}>
              <label className="block text-xs font-medium text-primary/70 mb-2.5 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                placeholder="you@example.com"
                required
              />
            </motion.div>

            <motion.div variants={itemVariants} custom={error ? 3 : 2}>
              <label className="block text-xs font-medium text-primary/70 mb-2.5 uppercase tracking-wider">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                placeholder="••••••••"
                required
              />
            </motion.div>

            <motion.button
              variants={itemVariants}
              custom={error ? 4 : 3}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 mt-6 bg-primary text-black font-medium rounded-xl hover:bg-primary/90 disabled:bg-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full" />
                  Loading...
                </>
              ) : (
                <>
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

          {/* Toggle */}
          <motion.div variants={itemVariants} custom={error ? 5 : 4} className="mt-8 text-center">
            <p className="text-primary/60 text-sm">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </motion.div>

          {/* Demo hint */}
          {isLogin && (
            <motion.div variants={itemVariants} custom={5} className="mt-6 pt-6 border-t border-primary/10">
              <p className="text-primary/50 text-xs mb-2">Demo account:</p>
              <p className="text-primary/70 text-sm">
                <span className="font-medium">demo@example.com</span> / <span className="font-medium">Demo@123</span>
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
