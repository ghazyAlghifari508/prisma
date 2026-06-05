'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, MessageCircle, MessageSquare, Star } from 'lucide-react';

interface ProjectDetail {
  id: string;
  title: string;
  description: string;
  status: string;
  members: any[];
  storyboards: any[];
  comments: any[];
  feedback: any[];
  activities: any[];
}

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'storyboards' | 'comments' | 'feedback'>(
    'overview'
  );
  const [newComment, setNewComment] = useState('');
  const [newFeedback, setNewFeedback] = useState({ type: 'general', content: '', score: 5 });

  const projectId = params.projectId as string;

  useEffect(() => {
    if (projectId) {
      fetchProject();
    }
  }, [projectId]);

  async function fetchProject() {
    try {
      const response = await fetch(`/api/projects/${projectId}`);
      if (response.ok) {
        const data = await response.json();
        setProject(data.data);
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function addComment() {
    if (!newComment.trim() || !project) return;

    try {
      const response = await fetch(`/api/projects/${projectId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newComment }),
      });

      if (response.ok) {
        const data = await response.json();
        setProject({
          ...project,
          comments: [data.data, ...project.comments],
        });
        setNewComment('');
      }
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  }

  async function addFeedback() {
    if (!newFeedback.content.trim() || !project) return;

    try {
      const response = await fetch(`/api/projects/${projectId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFeedback),
      });

      if (response.ok) {
        const data = await response.json();
        setProject({
          ...project,
          feedback: [data.data, ...project.feedback],
        });
        setNewFeedback({ type: 'general', content: '', score: 5 });
      }
    } catch (error) {
      console.error('Failed to add feedback:', error);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-primary/60">Project not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-primary/10 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/dashboard')}
              className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-primary" />
            </motion.button>
            <div>
              <h1 className="text-3xl font-bold text-primary">{project.title}</h1>
              <p className="text-primary/60 text-sm mt-1">
                {project.description || 'No description'}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-primary/10">
            {(['overview', 'storyboards', 'comments', 'feedback'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 font-medium text-sm transition-all duration-300 border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-primary/60 hover:text-primary/80'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-3 gap-6"
          >
            {/* Project details */}
            <div className="col-span-2 space-y-6">
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h3 className="text-lg font-semibold text-primary mb-4">Project Status</h3>
                <div className="flex items-center gap-3">
                  <span className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium uppercase tracking-wider">
                    {project.status}
                  </span>
                  <p className="text-primary/60">In Progress</p>
                </div>
              </div>

              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h3 className="text-lg font-semibold text-primary mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {project.activities.length === 0 ? (
                    <p className="text-primary/60 text-sm">No activity yet</p>
                  ) : (
                    project.activities.map((activity) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-3 pb-3 border-b border-primary/10 last:border-0"
                      >
                        <div className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                        <div>
                          <p className="text-primary text-sm font-medium">{activity.action}</p>
                          <p className="text-primary/60 text-xs">{activity.details}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">Team Members</h3>
                <div className="space-y-3">
                  {project.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-primary font-medium">{member.user.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-primary text-sm font-medium">{member.user.name}</p>
                        <p className="text-primary/50 text-xs">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <h3 className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">Stats</h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-primary/60">Storyboards</span>
                    <span className="text-primary font-bold">{project.storyboards.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary/60">Comments</span>
                    <span className="text-primary font-bold">{project.comments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary/60">Feedback</span>
                    <span className="text-primary font-bold">{project.feedback.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'comments' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="space-y-6">
            {/* Add comment */}
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
              <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Add Comment
              </h3>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts..."
                className="w-full px-4 py-3 mb-3 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300 resize-none"
                rows={3}
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addComment}
                className="px-6 py-2.5 bg-primary text-black rounded-xl hover:bg-primary/90 font-medium transition-all duration-300"
              >
                Post Comment
              </motion.button>
            </div>

            {/* Comments list */}
            <div className="space-y-4">
              {project.comments.length === 0 ? (
                <p className="text-primary/60 text-center py-8">No comments yet</p>
              ) : (
                project.comments.map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-primary/5 border border-primary/20 rounded-2xl"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-primary font-medium">{comment.user.name[0]}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-primary font-medium">{comment.user.name}</p>
                        <p className="text-primary/50 text-xs">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-primary/80 text-sm">{comment.content}</p>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'feedback' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="space-y-6">
            {/* Add feedback */}
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
              <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Add Feedback
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-primary/70 mb-2 uppercase tracking-wider">Type</label>
                  <select
                    value={newFeedback.type}
                    onChange={(e) => setNewFeedback({ ...newFeedback, type: e.target.value })}
                    className="w-full px-4 py-2.5 bg-primary/5 border border-primary/20 rounded-xl text-primary focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                  >
                    <option>general</option>
                    <option>composition</option>
                    <option>color</option>
                    <option>lighting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-primary/70 mb-2 uppercase tracking-wider">
                    Score (1-10)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newFeedback.score}
                    onChange={(e) =>
                      setNewFeedback({ ...newFeedback, score: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2.5 bg-primary/5 border border-primary/20 rounded-xl text-primary focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300"
                  />
                </div>
                <textarea
                  value={newFeedback.content}
                  onChange={(e) => setNewFeedback({ ...newFeedback, content: e.target.value })}
                  placeholder="Your feedback..."
                  className="w-full px-4 py-3 bg-primary/5 border border-primary/20 rounded-xl text-primary placeholder-primary/30 focus:outline-none focus:border-primary/50 focus:bg-primary/10 transition-all duration-300 resize-none"
                  rows={3}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={addFeedback}
                className="mt-4 px-6 py-2.5 bg-primary text-black rounded-xl hover:bg-primary/90 font-medium transition-all duration-300"
              >
                Submit Feedback
              </motion.button>
            </div>

            {/* Feedback list */}
            <div className="space-y-4">
              {project.feedback.length === 0 ? (
                <p className="text-primary/60 text-center py-8">No feedback yet</p>
              ) : (
                project.feedback.map((fb) => (
                  <motion.div
                    key={fb.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-primary/5 border border-primary/20 rounded-2xl"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-primary font-medium">{fb.user.name[0]}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="text-primary font-medium">{fb.user.name}</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                            {fb.type}
                          </span>
                          {fb.score && (
                            <span className="text-xs text-primary font-bold">
                              {fb.score}/10
                            </span>
                          )}
                        </div>
                        <p className="text-primary/50 text-xs">
                          {new Date(fb.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-primary/80 text-sm">{fb.content}</p>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'storyboards' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <p className="text-primary/60 mb-4">Storyboard management coming soon</p>
          </motion.div>
        )}
      </main>
    </div>
  );
}
