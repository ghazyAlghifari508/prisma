'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { motion } from 'framer-motion';
import { Plus, Loader2, LogOut, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string | null;
  status: string;
  thumbnail: string | null;
  createdAt: string;
  _count: {
    storyboards: number;
    comments: number;
    feedback: number;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading, logout } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState('');

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch projects
  useEffect(() => {
    if (user) {
      fetchProjects();
    }
  }, [user]);

  async function fetchProjects() {
    try {
      const response = await fetch('/api/projects');
      if (response.ok) {
        const data = await response.json();
        setProjects(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function createProject() {
    if (!newProjectTitle.trim()) return;

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newProjectTitle,
          description: '',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setProjects([data.data, ...projects]);
        setNewProjectTitle('');
        setShowNewProject(false);
      }
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-primary/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <Link href="/">
                <h1 className="text-3xl font-bold text-primary hover:text-primary/80 transition-colors">Prisma</h1>
              </Link>
              <p className="text-primary/60 text-sm mt-1">
                Welcome back, <span className="text-primary">{user?.name}</span>
              </p>
            </motion.div>
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 hover:border-primary/60 text-primary hover:text-primary/80 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Create Project Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-16"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">Your Projects</h2>
              <p className="text-primary/60">Manage and collaborate on your creative work</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNewProject(!showNewProject)}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-black hover:bg-primary/90 transition-all duration-300"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-medium">New Project</span>
            </motion.button>
          </motion.div>

          {showNewProject && (
            <motion.div
              variants={itemVariants}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 bg-primary/5 border border-primary/20 rounded-2xl"
            >
              <input
                type="text"
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && createProject()}
                placeholder="Enter project title..."
                className="w-full px-4 py-3 mb-4 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={createProject}
                  className="flex-1 px-4 py-2.5 bg-primary text-black rounded-xl hover:bg-primary/90 font-medium transition-all duration-300"
                >
                  Create Project
                </button>
                <button
                  onClick={() => setShowNewProject(false)}
                  className="flex-1 px-4 py-2.5 border border-primary/20 rounded-xl text-primary hover:border-primary/50 font-medium transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <motion.div
            variants={itemVariants}
            className="text-center py-20"
          >
            <p className="text-primary/60 mb-6 text-lg">
              No projects yet. Create your first one to get started!
            </p>
            <button
              onClick={() => setShowNewProject(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-all duration-300"
            >
              <Plus className="w-5 h-5" />
              Create First Project
            </button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Link href={`/dashboard/projects/${project.id}`}>
                  <div className="h-full p-6 rounded-2xl border border-primary/20 hover:border-primary/40 bg-black hover:bg-primary/5 transition-all duration-300">
                    {/* Project thumbnail */}
                    <div
                      className="w-full h-40 mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden"
                      style={{
                        backgroundImage: project.thumbnail
                          ? `url(${project.thumbnail})`
                          : undefined,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    >
                      {!project.thumbnail && (
                        <span className="text-sm text-primary/40">No thumbnail</span>
                      )}
                    </div>

                    {/* Project info */}
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-primary group-hover:text-primary/90 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-primary/60 mt-2 line-clamp-2">
                        {project.description || 'No description added'}
                      </p>
                    </div>

                    {/* Status badge */}
                    <div className="mb-4">
                      <span className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium uppercase tracking-wider">
                        {project.status}
                      </span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 text-xs border-t border-primary/10 pt-4">
                      <div className="text-center">
                        <p className="text-primary/60 mb-1">Storyboards</p>
                        <p className="text-primary font-bold text-lg">{project._count.storyboards}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-primary/60 mb-1">Comments</p>
                        <p className="text-primary font-bold text-lg">{project._count.comments}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-primary/60 mb-1">Feedback</p>
                        <p className="text-primary font-bold text-lg">{project._count.feedback}</p>
                      </div>
                    </div>

                    {/* Hover indicator */}
                    <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-xs text-primary/60">View project</span>
                      <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
}
