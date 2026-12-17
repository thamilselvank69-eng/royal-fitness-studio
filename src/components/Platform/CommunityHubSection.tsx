import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Award, Users, Calendar } from 'lucide-react';
import { fetchChallenges, joinChallenge, fetchArticles } from '../../lib/platformStore';
import type { Challenge, Article } from '../../types/platform';

export const CommunityHubSection: React.FC = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [articleSearch, setArticleSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [joinName, setJoinName] = useState('');

  const refresh = async () => {
    setChallenges(await fetchChallenges());
    setArticles(fetchArticles(true));
  };

  useEffect(() => {
    refresh();
  }, []);

  const filteredArticles = articles.filter((a) => {
    const matchesQuery =
      a.title.toLowerCase().includes(articleSearch.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(articleSearch.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || a.category === selectedCategory;
    return matchesQuery && matchesCat;
  });

  return (
    <section id="community-hub" className="py-16 sm:py-10 md:py-12 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. CHALLENGES & LEADERBOARD */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#F4C542]">
              ROYAL COMMUNITY CHALLENGES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading uppercase mt-2">
              FITNESS CHALLENGES &amp; <span className="text-[#F4C542]">LEADERBOARD</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#B8B8B8] mt-2">
              Join active gym challenges, track your consistency, and earn verified badges.
            </p>
          </div>

          {challenges.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#121212] border border-white/10 text-center text-xs text-[#B8B8B8]">
              No active challenges right now. New challenges launched by the Royal Fitness Studio owner will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((ch) => (
                <div key={ch.id} className="p-6 rounded-2xl bg-[#121212] border border-[#D4AF37]/30 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4C542] flex items-center">
                        <Award className="w-3.5 h-3.5 mr-1" /> Badge: {ch.badge_name}
                      </span>
                      <h3 className="text-lg font-black text-white mt-1">{ch.title}</h3>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-[#B8B8B8] font-bold">
                      {ch.duration_days} Days
                    </span>
                  </div>
                  <p className="text-xs text-[#B8B8B8]">{ch.description}</p>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Your Name to Join"
                      value={joinName}
                      onChange={(e) => setJoinName(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#0B0B0B] border border-white/10 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!joinName.trim()) return;
                        joinChallenge(ch.id, joinName.trim());
                        setJoinName('');
                        refresh();
                      }}
                      className="px-4 py-2 rounded-xl bg-[#F4C542] text-black text-xs font-bold uppercase"
                    >
                      Join
                    </button>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <div className="text-[11px] font-bold text-white flex items-center mb-2">
                      <Users className="w-3.5 h-3.5 mr-1.5 text-[#F4C542]" />
                      Participants ({ch.participants.length})
                    </div>
                    {ch.participants.length === 0 ? (
                      <p className="text-[11px] text-[#B8B8B8]">Be the first member to join this challenge.</p>
                    ) : (
                      <div className="space-y-1">
                        {ch.participants
                          .slice()
                          .sort((a, b) => b.score - a.score)
                          .map((p, idx) => (
                            <div key={idx} className="flex justify-between text-xs text-[#D0D0D0]">
                              <span>#{idx + 1} {p.member_name}</span>
                              <span className="text-[#F4C542] font-bold">{p.score} pts</span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 2. FITNESS BLOG & RESOURCE CENTRE */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#F4C542] flex items-center">
                <BookOpen className="w-3.5 h-3.5 mr-1.5" /> FITNESS RESOURCE CENTRE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-heading uppercase mt-1">
                TRAINING GUIDES &amp; <span className="text-[#F4C542]">ARTICLES</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#B8B8B8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                  className="pl-8 pr-3 py-2 rounded-xl bg-[#141414] border border-white/10 text-xs text-white"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#141414] border border-white/10 text-xs text-white"
              >
                <option value="ALL">All Categories</option>
                <option value="Workout Guides">Workout Guides</option>
                <option value="Muscle Building">Muscle Building</option>
                <option value="Weight Management">Weight Management</option>
                <option value="Nutrition">Nutrition</option>
                <option value="Announcements">Announcements</option>
              </select>
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#121212] border border-white/10 text-center text-xs text-[#B8B8B8]">
              No published articles yet. Articles published from the Owner Admin Dashboard will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredArticles.map((art) => (
                <article key={art.id} className="p-5 rounded-2xl bg-[#121212] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4C542]">
                      {art.category}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1.5">{art.title}</h3>
                    <p className="text-xs text-[#B8B8B8] mt-2 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-[#B8B8B8]">
                    <span>By {art.author_name}</span>
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(art.published_at).toLocaleDateString()}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
