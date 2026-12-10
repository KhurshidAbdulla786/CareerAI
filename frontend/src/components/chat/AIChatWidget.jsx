import { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiSend, FiUser, FiZap, FiMinimize2 } from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';

export default function AIChatWidget() {
  const [o, setO] = useState(false);
  const [m, setM] = useState([]);
  const [i, setI] = useState('');
  const [l, setL] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (o) chatAPI.getHistory().then(res => setM(res.data.data?.messages || [])).catch(() => {});
  }, [o]);

  useEffect(() => {
    if (o) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [m, o]);

  const send = async (e) => {
    if (e) e.preventDefault();
    if (!i.trim() || l) return;
    const q = i.trim();
    setM(p => [...p, { role: 'user', content: q }]);
    setI('');
    setL(true);
    try {
      const res = await chatAPI.sendMessage(q);
      setM(p => [...p, { role: 'assistant', content: res.data.data.response }]);
    } catch {
      setM(p => p.slice(0, -1));
    } finally {
      setL(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!o && (
          <motion.button
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
            onClick={() => setO(true)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-xl hover:bg-blue-800 relative"
          >
            <FiMessageSquare className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {o && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="flex h-[360px] w-[280px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2 bg-white">
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                  <FiZap className="h-3 w-3" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">CareerAI</h3>
                  <span className="text-[9px] text-emerald-600 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
                  </span>
                </div>
              </div>
              <button onClick={() => setO(false)} className="text-slate-400 hover:text-slate-700">
                <FiMinimize2 className="h-3 w-3" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-slate-50 text-xs">
              {m.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-2">
                  <FiZap className="h-4 w-4 text-blue-700 mb-1" />
                  <p className="font-bold text-slate-800 text-xs mb-1">How can I help?</p>
                  <button onClick={() => setI('What jobs suit my profile?')} className="mt-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-blue-50">
                    What jobs suit my profile?
                  </button>
                </div>
              ) : (
                m.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-1.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-blue-700'
                    }`}>
                      {msg.role === 'user' ? <FiUser className="w-2.5 h-2.5" /> : <FiZap className="w-2.5 h-2.5" />}
                    </div>
                    <div className={`max-w-[82%] rounded-xl px-2.5 py-1.5 text-xs ${
                      msg.role === 'user' ? 'bg-blue-700 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.role === 'user' ? <p>{msg.content}</p> : <ReactMarkdown>{msg.content}</ReactMarkdown>}
                    </div>
                  </div>
                ))
              )}
              {l && <div className="text-[10px] text-slate-500 bg-white border border-slate-200 px-2 py-1 rounded-xl w-fit">Thinking...</div>}
              <div ref={endRef} />
            </div>
            <div className="border-t border-slate-200 bg-white p-2">
              <form onSubmit={send} className="flex items-center gap-1.5">
                <input
                  type="text" value={i} onChange={e => setI(e.target.value)} placeholder="Ask AI..."
                  className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button type="submit" disabled={!i.trim() || l} className="h-7 w-7 rounded-lg bg-blue-700 text-white flex items-center justify-center hover:bg-blue-800 disabled:opacity-50">
                  <FiSend className="h-3 w-3" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
