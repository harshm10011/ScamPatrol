import React, { useState } from 'react';
import { api } from '../api/client';
import { X, KeyRound } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<Props> = ({ onClose, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (!username.trim() || !password) {
        throw new Error('Please enter both Admin ID and Password.');
      }

      const res = await api.adminLogin({
        username: username.trim(),
        password,
      });

      localStorage.setItem('csc_admin_token', res.token);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Access denied. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
      <div className="relative max-w-sm w-full bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452] p-6 md:p-8 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFDB45] border-3 border-[#002452] text-[#002452] flex items-center justify-center text-2xl shadow-[3px_3px_0_#002452] mb-3">
            <KeyRound className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div className="inline-block bg-red-100 text-red-700 border-2 border-red-500 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-2">
            Restricted System
          </div>
          <h2 className="text-2xl font-black text-[#002452] uppercase tracking-tight">
            Admin Portal Access
          </h2>
          <p className="text-xs font-bold text-[#002452]/70 mt-1">
            Research staff and evaluation metrics login.
          </p>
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
          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-1">
              Admin Login ID
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              autoFocus
              className="w-full px-4 py-2.5 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl text-sm font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-[#002452] mb-1">
              Secret Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl text-sm font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none shadow-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 rounded-full bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] border-4 border-[#002452] font-black text-sm uppercase tracking-wider shadow-[4px_4px_0_#002452] transition cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <span>Verifying...</span> : <span>Access Admin Console →</span>}
          </button>
        </form>
      </div>
    </div>
  );
};
