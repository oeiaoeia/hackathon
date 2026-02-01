
import React, { useState } from 'react';
import { MOCK_CHATS } from '../constants';

const CommHub: React.FC = () => {
  const [messages, setMessages] = useState(MOCK_CHATS);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      sender: 'Michael D.',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSelf: true,
      avatar: 'https://picsum.photos/seed/caregiver/100/100'
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-slate-50 dark:bg-surface-darker animate-in fade-in duration-500">
      {/* Sidebar List */}
      <div className="hidden w-80 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-surface-darker md:flex shrink-0">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Messages</h2>
            <button className="flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-primary/10">
              <span className="material-symbols-outlined text-xl">edit_square</span>
            </button>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full rounded-xl border-none bg-slate-100 pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:bg-surface-dark"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-2">
          <div className="flex items-center gap-4 rounded-xl bg-primary/5 p-4 ring-1 ring-primary/20">
            <div className="relative h-12 w-12 shrink-0">
              <img src="https://picsum.photos/seed/doctor/100/100" className="h-full w-full rounded-full" alt="Dr" />
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-surface-dark"></div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-sm font-bold truncate">Dr. Sarah Jenkins</p>
                <span className="text-[10px] text-slate-400">2m</span>
              </div>
              <p className="text-xs text-primary font-medium truncate">Trends look much better...</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl p-4 hover:bg-slate-50 dark:hover:bg-surface-dark transition-colors cursor-pointer">
            <div className="h-12 w-12 shrink-0 rounded-full bg-slate-200 dark:bg-surface-dark flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-500">groups</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-sm font-bold truncate">Family Care Group</p>
                <span className="text-[10px] text-slate-400">10m</span>
              </div>
              <p className="text-xs text-slate-500 truncate">Dad: Mom ate a full lunch...</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col h-full">
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-surface-darker shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <h3 className="text-lg font-bold flex items-center gap-2">
                Dr. Sarah Jenkins
                <span className="inline-flex items-center gap-1 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-bold text-green-700 dark:bg-green-500/10 dark:text-green-400">
                  <span className="material-symbols-outlined text-xs fill-icon">lock</span> SECURE
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-text-secondary">Cardiology • Online</p>
            </div>
          </div>
          <div className="flex gap-1">
            <button className="h-10 w-10 rounded-full text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-surface-dark">
              <span className="material-symbols-outlined">videocam</span>
            </button>
            <button className="h-10 w-10 rounded-full text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-surface-dark">
              <span className="material-symbols-outlined">call</span>
            </button>
            <button className="h-10 w-10 rounded-full text-slate-400 hover:bg-slate-100 hover:text-primary dark:hover:bg-surface-dark">
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-center">
            <span className="rounded-full bg-slate-200 px-3 py-1 text-[10px] font-bold text-slate-500 dark:bg-surface-dark dark:text-text-secondary">TODAY</span>
          </div>
          
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.isSelf ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
              {msg.avatar && (
                <img src={msg.avatar} className="h-8 w-8 rounded-full shrink-0" alt="Avatar" />
              )}
              {!msg.avatar && <div className="h-8 w-8 shrink-0" />}
              <div className={`flex flex-col gap-1 max-w-[70%] ${msg.isSelf ? 'items-end' : ''}`}>
                <div className={`rounded-2xl p-4 text-sm shadow-sm ring-1 ${
                  msg.isSelf 
                  ? 'bg-primary text-white ring-primary/20 rounded-tr-none' 
                  : 'bg-white ring-slate-200 dark:bg-surface-dark dark:ring-white/5 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  {msg.time} {msg.isSelf ? '• READ' : ''}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-200 dark:border-slate-800 dark:bg-surface-darker shrink-0">
          <div className="max-w-4xl mx-auto flex items-end gap-3">
             <button className="p-3 text-slate-400 hover:text-primary rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark">
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <div className="flex-1 flex items-center bg-slate-100 dark:bg-surface-dark rounded-2xl p-1 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Type a message..."
                className="w-full bg-transparent border-none text-sm resize-none py-3 px-3 focus:ring-0 max-h-32"
                rows={1}
              />
              <button className="p-2 text-slate-400 hover:text-primary">
                <span className="material-symbols-outlined text-xl">sentiment_satisfied</span>
              </button>
            </div>
            <button 
              onClick={handleSend}
              className="p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/20 hover:bg-blue-600 active:scale-90 transition-all"
            >
              <span className="material-symbols-outlined text-xl fill-icon">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden w-80 border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-surface-darker xl:flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
           <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">book_2</span>
              Knowledge Log
            </h3>
            <button className="text-[11px] font-bold text-primary uppercase tracking-widest">View All</button>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-surface-dark">
            <p className="text-xs font-bold text-slate-400 mb-2 uppercase">Today, 8:30 AM</p>
            <p className="text-sm leading-relaxed">Felt light-headed 15 mins after taking Lisinopril. Sat down for 5 mins and it passed.</p>
          </div>
          <button className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-bold text-slate-400 hover:border-primary hover:text-primary dark:border-slate-700">
            <span className="material-symbols-outlined text-lg">add</span>
            Add Entry
          </button>
        </div>
        
        <div className="p-6">
           <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-500">history_edu</span>
              Care Journal
            </h3>
            <button className="text-[11px] font-bold text-primary uppercase tracking-widest">Share</button>
          </div>
          <div className="relative border-l-2 border-slate-100 pl-4 space-y-6 dark:border-slate-800">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-surface-darker"></div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Lunch Update</span>
                  <span className="text-[10px] text-slate-400">12:30 PM</span>
                </div>
                <p className="text-xs text-slate-500">Mom ate a full sandwich and soup. Appetite seems good today.</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-slate-300 ring-4 ring-white dark:ring-surface-darker"></div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Pick up meds</span>
                  <span className="text-[10px] text-slate-400">Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommHub;
