import React, { useState } from 'react';
import { UserPlus, Heart } from 'lucide-react';

interface RegistrationProps {
  onRegister: (name: string, likes: string) => void;
  isMatchingDone: boolean;
}

const Registration: React.FC<RegistrationProps> = ({ onRegister, isMatchingDone }) => {
  const [name, setName] = useState('');
  const [likes, setLikes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onRegister(name, likes);
      setName('');
      setLikes('');
    }
  };

  if (isMatchingDone) {
    return (
      <div className="text-center p-8 glass-panel rounded-2xl">
        <h3 className="text-2xl font-serif text-red-400 mb-2">Registration Closed</h3>
        <p className="text-slate-400">The Secret Santa matching has already occurred! See you at the party!</p>
      </div>
    );
  }

  return (
    <div className="glass-panel p-8 rounded-2xl shadow-xl max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center font-serif text-white bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-amber-200">
        Join the Secret Santa
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Your Name / Nickname
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <UserPlus className="h-5 w-5 text-slate-500" />
            </div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 bg-slate-800/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
              placeholder="e.g. Thai Angel"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Things I Like / Wishlist (Optional)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
              <Heart className="h-5 w-5 text-slate-500" />
            </div>
            <textarea
              value={likes}
              onChange={(e) => setLikes(e.target.value)}
              rows={3}
              className="block w-full pl-10 pr-3 py-3 bg-slate-800/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-white placeholder-slate-500 transition-all"
              placeholder="e.g. Chocolates, Anime, Craft Beer, Cats..."
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            * We'll use AI to suggest gifts to your Santa based on this!
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-red-600/30 transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Register for Party
        </button>
      </form>
    </div>
  );
};

export default Registration;
