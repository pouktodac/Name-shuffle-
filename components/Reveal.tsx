import React, { useState } from 'react';
import { Participant } from '../types';
import { Gift, Wand2, Loader2, PartyPopper } from 'lucide-react';
import { getGiftSuggestions } from '../services/geminiService';

interface RevealProps {
  participants: Participant[];
}

const Reveal: React.FC<RevealProps> = ({ participants }) => {
  const [selectedId, setSelectedId] = useState<string>('');
  const [revealedMatch, setRevealedMatch] = useState<Participant | null>(null);
  const [giftIdeas, setGiftIdeas] = useState<Array<{ title: string; description: string; priceRange: string }>>([]);
  const [loadingIdeas, setLoadingIdeas] = useState(false);

  const handleReveal = () => {
    if (!selectedId) return;
    
    const currentUser = participants.find(p => p.id === selectedId);
    if (currentUser && currentUser.assignedToId) {
      const match = participants.find(p => p.id === currentUser.assignedToId);
      if (match) {
        setRevealedMatch(match);
        setGiftIdeas([]); // Reset previous
        fetchIdeas(match);
      }
    }
  };

  const fetchIdeas = async (match: Participant) => {
    setLoadingIdeas(true);
    try {
      const ideas = await getGiftSuggestions(match.name, match.likes || 'Surprise me!');
      setGiftIdeas(ideas);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingIdeas(false);
    }
  };

  // Only show users who have been assigned a match
  const eligibleViewers = participants.filter(p => !!p.assignedToId);

  return (
    <div className="glass-panel p-8 rounded-2xl shadow-xl max-w-2xl mx-auto border-t-4 border-amber-400">
      <div className="text-center mb-8">
        <PartyPopper className="w-12 h-12 text-amber-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold font-serif text-white">
          It's Matching Time!
        </h2>
        <p className="text-slate-400 mt-2">Find out who you are the Secret Santa for.</p>
      </div>

      {!revealedMatch ? (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            Select Your Name
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="block w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-amber-500 outline-none"
          >
            <option value="">-- Who are you? --</option>
            {eligibleViewers.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <button
            onClick={handleReveal}
            disabled={!selectedId}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-500 text-slate-900 font-bold py-3 px-4 rounded-xl transition-colors mt-4"
          >
            Reveal My Match
          </button>
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in duration-500">
          <div className="bg-slate-800/80 rounded-xl p-6 text-center border border-amber-500/30 mb-6">
             <p className="text-slate-400 text-sm uppercase tracking-widest mb-2">You are the Secret Santa for</p>
             <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 font-serif mb-4">
               {revealedMatch.name}
             </h1>
             {revealedMatch.likes && (
               <div className="bg-slate-900/50 p-4 rounded-lg inline-block max-w-sm">
                 <p className="text-xs text-slate-500 mb-1">THEY LIKE:</p>
                 <p className="text-white italic">"{revealedMatch.likes}"</p>
               </div>
             )}
          </div>

          <div className="mt-8">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-lg font-semibold text-white flex items-center">
                 <Wand2 className="w-5 h-5 mr-2 text-purple-400" />
                 AI Gift Ideas
               </h3>
               {loadingIdeas && <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />}
             </div>
             
             {loadingIdeas ? (
               <div className="space-y-3">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="h-20 bg-slate-800/50 rounded-xl animate-pulse"></div>
                 ))}
               </div>
             ) : (
               <div className="grid gap-4">
                 {giftIdeas.map((idea, idx) => (
                   <div key={idx} className="bg-slate-800/40 p-4 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
                     <div className="flex justify-between items-start mb-1">
                       <h4 className="font-bold text-purple-200">{idea.title}</h4>
                       <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">{idea.priceRange}</span>
                     </div>
                     <p className="text-sm text-slate-400">{idea.description}</p>
                   </div>
                 ))}
               </div>
             )}
          </div>
          
          <button 
            onClick={() => {
              setRevealedMatch(null);
              setSelectedId('');
            }}
            className="mt-8 text-slate-500 hover:text-white text-sm w-full text-center hover:underline"
          >
            Close / Not you?
          </button>
        </div>
      )}
    </div>
  );
};

export default Reveal;
