import Navbar from './Navbar';
import AIChatWidget from '../chat/AIChatWidget';

export const PageLayout = ({ children, fullWidth = false }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fc]">
      <Navbar />

      {fullWidth ? (
        <main className="flex-1">
          {children}
        </main>
      ) : (
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {children}
        </main>
      )}

      {/* Slim app-shell status bar — not a marketing footer */}
      <div className="mt-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-600 select-none">
            © {new Date().getFullYear()} CareerAI
          </p>
          <p className="text-xs text-slate-700 select-none hidden sm:block">
            Powered by{' '}
            <span className="text-blue-500/70">Groq AI</span>
          </p>
        </div>
      </div>
      <AIChatWidget />
    </div>
  );
};
