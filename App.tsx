import React, { useState, useEffect } from 'react';
import { Participant } from './types';
import EventInfo from './components/EventInfo';
import Registration from './components/Registration';
import Reveal from './components/Reveal';
import { Snowflake, Users, Shuffle } from 'lucide-react';

const STORAGE_KEY = 'thai_angel_participants';
const IS_MATCHED_KEY = 'thai_angel_matched_status';

const App: React.FC = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [isMatched, setIsMatched] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'register' | 'reveal'>('register');

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const savedStatus = localStorage.getItem(IS_MATCHED_KEY);
    
    if (savedData) {
      setParticipants(JSON.parse(savedData));
    }
    if (savedStatus === 'true') {
      setIsMatched(true);
      setActiveTab('reveal');
    }
  }, []);

  const handleRegister = (name: string, likes: string) => {
    const newParticipant: Participant = {
      id: crypto.randomUUID(),
      name,
      likes,
      timestamp: Date.now(),
    };
    
    const updated = [...participants, newParticipant];
    setParticipants(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const triggerMatching = () => {
    if (participants.length < 2) {
      alert("Need at least 2 people to match!");
      return;
    }

    if (!confirm(`Are you sure you want to run the matching for ${participants.length} people? This cannot be undone easily.`)) {
      return;
    }

    // Clone array
    let givers = [...participants];
    let receivers = [...participants];
    
    // Simple shuffle algorithm
    // We shuffle receivers until no one is assigned to themselves
    let validMatch = false;
    let attempts = 0;
    
    while (!validMatch && attempts < 100) {
        // Fisher-Yates Shuffle receivers
        for (let i = receivers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [receivers[i], receivers[j]] = [receivers[j], receivers[i]];
        }
        
        // Check self-assignment
        let hasSelf = false;
        for (let i = 0; i < givers.length; i++) {
            if (givers[i].id === receivers[i].id) {
                hasSelf = true;
                break;
            }
        }
        
        if (!hasSelf) validMatch = true;
        attempts++;
    }

    if (!validMatch) {
        alert("Matching failed (mathematical improbability). Please try again.");
        return;
    }

    // Assign
    const matchedParticipants = givers.map((giver, index) => ({
        ...giver,
        assignedToId: receivers[index].id
    }));

    setParticipants(matchedParticipants);
    setIsMatched(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(matchedParticipants));
    localStorage.setItem(IS_MATCHED_KEY, 'true');
    setActiveTab('reveal');
  };

  const resetAll = () => {
    if(confirm("Reset entire system? All data will be lost.")) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(IS_MATCHED_KEY);
      setParticipants([]);
      setIsMatched(false);
      setActiveTab('register');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[url('https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=2500&auto=format&fit=crop')] bg-cover bg-center bg-fixed bg-no-repeat bg-blend-multiply text-white">
      <div className="bg-gradient-to-b from-slate-900/90 to-slate-900/80 min-h-screen backdrop-blur-sm overflow-y-auto pb-20">
        
        {/* Header */}
        <header className="pt-10 pb-6 text-center px-4">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-red-600/20 border border-red-500/30 mb-4 animate-bounce">
            <Snowflake className="w-6 h-6 text-red-400 mr-2" />
            <span className="text-red-200 text-sm font-bold uppercase tracking-widest">Dec 25 • Christmas Party</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-serif bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-amber-200 to-green-500 drop-shadow-lg mb-2">
            Thai Angel's Secret Santa
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Register your name, share your wishlist, and get ready for a magical night at Thai Angel Bar & Buds!
          </p>
        </header>

        <main className="container mx-auto px-4 max-w-4xl">
          <EventInfo />

          {/* Controls / Tabs */}
          <div className="flex justify-center mb-8 gap-4">
             <button
               onClick={() => setActiveTab('register')}
               className={`px-6 py-2 rounded-full font-semibold transition-all ${
                 activeTab === 'register' 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
               }`}
             >
               Register
             </button>
             <button
               onClick={() => setActiveTab('reveal')}
               className={`px-6 py-2 rounded-full font-semibold transition-all ${
                 activeTab === 'reveal' 
                  ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/30' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
               }`}
             >
               Reveal Match
             </button>
          </div>

          <div className="transition-all duration-500 ease-in-out">
            {activeTab === 'register' && (
              <div className="space-y-8">
                <Registration onRegister={handleRegister} isMatchingDone={isMatched} />
                
                {/* Participant List Preview */}
                <div className="glass-panel p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold flex items-center text-slate-200">
                      <Users className="w-5 h-5 mr-2" />
                      Who's In? ({participants.length})
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {participants.length === 0 ? (
                      <span className="text-slate-500 italic">No one yet. Be the first!</span>
                    ) : (
                      participants.map(p => (
                        <span key={p.id} className="bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-sm text-slate-300">
                          {p.name}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reveal' && (
              <>
                {isMatched ? (
                  <Reveal participants={participants} />
                ) : (
                  <div className="text-center py-20 glass-panel rounded-2xl">
                     <p className="text-xl text-slate-400 mb-6">Matching hasn't started yet.</p>
                     <p className="text-slate-500 text-sm">Wait for December 22nd or ask the admin!</p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Admin Controls (Mock for demo purposes) */}
          <div className="mt-20 border-t border-slate-800 pt-8 flex justify-center gap-4 opacity-30 hover:opacity-100 transition-opacity">
             <button 
                onClick={triggerMatching}
                disabled={isMatched}
                className="flex items-center text-sm bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded disabled:opacity-50"
             >
               <Shuffle className="w-4 h-4 mr-2" />
               {isMatched ? 'Matching Complete' : 'Admin: Run Matching'}
             </button>
             <button 
                onClick={resetAll}
                className="text-sm bg-red-900/50 hover:bg-red-900 px-4 py-2 rounded text-red-200"
             >
               Reset System
             </button>
          </div>
        </main>
        
        <footer className="text-center text-slate-600 text-sm mt-12 pb-8">
           <p>© 2024 Thai Angel Bar & Buds. All rights reserved.</p>
           <p className="text-xs mt-1">Made with Gemini API & React</p>
        </footer>
      </div>
    </div>
  );
};

export default App;