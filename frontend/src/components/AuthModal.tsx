import React, { useState } from 'react';
import { api } from '../api/client';
import { Participant, GameSession } from '../types';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSuccess: (participant: Participant, session: GameSession) => void;
}

const AVATARS = [
  { id: 'MAYOR', label: 'Mayor Detective', emoji: '🎩', desc: 'Chief Protector' },
  { id: 'SLEUTH', label: 'Cyber Sleuth', emoji: '🕵️', desc: 'Threat Analyst' },
  { id: 'GUARDIAN', label: 'Shield Warden', emoji: '🛡️', desc: 'Defense Specialist' },
  { id: 'HACKER', label: 'Ethical Hunter', emoji: '💻', desc: 'Code Investigator' },
];

export const AuthModal: React.FC<Props> = ({ onClose, onSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('MAYOR');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        if (!name.trim()) throw new Error('Please enter your detective codename.');
        if (!email.trim() || !email.includes('@')) throw new Error('Please enter a valid email address.');
        if (password.length < 4) throw new Error('Password must be at least 4 characters.');

        const res = await api.signup({
          name: name.trim(),
          email: email.trim(),
          password,
          avatar: selectedAvatar,
        });

        localStorage.setItem('csc_auth_token', res.token);
        localStorage.setItem('csc_participant_id', res.participant.id);
        onSuccess(res.participant, res.session);
      } else {
        if (!email.trim()) throw new Error('Please enter your email.');
        if (!password) throw new Error('Please enter your password.');

        const res = await api.login({ email: email.trim(), password });
        if (res.token && (res.token.includes('admin') || res.participant?.email === 'admin@csc.org')) {
          localStorage.setItem('csc_admin_token', res.token);
        }
        localStorage.setItem('csc_auth_token', res.token);
        localStorage.setItem('csc_participant_id', res.participant.id);
        onSuccess(res.participant, res.session);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
      <div className="relative max-w-md w-full bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452] p-6 md:p-8 overflow-hidden max-h-[94vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 bg-[#FFDB45] border-2 border-[#002452] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-[#002452] shadow-[2px_2px_0_#002452] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" />
            <span>ScamPatrol HQ</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#002452] uppercase tracking-tight">
            {isSignUp ? 'Join the Slayers' : 'Detective Login'}
          </h2>
          <p className="text-xs font-bold text-[#002452]/70 mt-1">
            {isSignUp
              ? 'Create your free account to track scam defense scores and save city progress.'
              : 'Sign in to resume your active city patrols and badge achievements.'}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="grid grid-cols-2 gap-2 bg-[#FFF9ED] p-1.5 rounded-2xl mb-6 border-2 border-[#002452]">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setError(null);
            }}
            className={`py-2 text-xs font-black uppercase tracking-wider rounded-xl transition cursor-pointer ${
              !isSignUp
                ? 'bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452]'
                : 'text-[#002452]/70 hover:text-[#002452]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setError(null);
            }}
            className={`py-2 text-xs font-black uppercase tracking-wider rounded-xl transition cursor-pointer ${
              isSignUp
                ? 'bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452]'
                : 'text-[#002452]/70 hover:text-[#002452]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Chip */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border-2 border-red-500 rounded-2xl text-xs font-bold text-red-900 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-1">
                Detective Codename / Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-[#002452]/60 stroke-[2.5]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Agent Phoenix"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl text-sm font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none shadow-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#002452]/60 stroke-[2.5]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl text-sm font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#002452]/60 stroke-[2.5]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl text-sm font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none shadow-sm"
              />
            </div>
          </div>

          {/* Avatar Picker for Sign Up */}
          {isSignUp && (
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-2">
                Choose Your Detective Persona
              </label>
              <div className="grid grid-cols-2 gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setSelectedAvatar(av.id)}
                    className={`p-2.5 rounded-2xl border-2 border-[#002452] transition text-left flex items-center gap-2.5 cursor-pointer ${
                      selectedAvatar === av.id
                        ? 'bg-[#FFDB45] text-[#002452] shadow-[3px_3px_0_#002452]'
                        : 'bg-white text-[#002452] hover:bg-[#FFF9ED]'
                    }`}
                  >
                    <span className="text-2xl">{av.emoji}</span>
                    <div>
                      <div className="text-xs font-black leading-none">
                        {av.label}
                      </div>
                      <div className="text-[10px] font-bold text-[#002452]/70 mt-1">
                        {av.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 rounded-full bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] border-4 border-[#002452] font-black text-sm uppercase tracking-wider shadow-[4px_4px_0_#002452] transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <span>{isSignUp ? 'Create My Account →' : 'Enter the City →'}</span>
            )}
          </button>
        </form>

        <div className="text-center mt-5">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            className="text-xs font-black text-[#002452]/70 hover:text-[#002452] hover:underline transition cursor-pointer"
          >
            {isSignUp
              ? 'Already registered? Sign in here'
              : "Don't have an account? Sign up in 10 seconds"}
          </button>
        </div>
      </div>
    </div>
  );
};
