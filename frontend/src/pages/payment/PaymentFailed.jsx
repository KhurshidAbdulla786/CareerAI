import { Link } from 'react-router-dom';
import { FiXCircle, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';

export default function PaymentFailed() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f9fc] px-4 py-10">
      <div className="max-w-md w-full text-center flex flex-col items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <FiXCircle className="w-10 h-10 text-red-700" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Payment Failed</h1>
          <p className="text-slate-600">
            Your payment was not completed. No charges were made to your account.
          </p>
        </div>

        <div className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-left space-y-2">
          <p className="text-sm text-slate-600 font-medium">Common reasons:</p>
          <ul className="space-y-1.5 text-sm text-slate-500">
            <li>• Insufficient funds</li>
            <li>• Card declined by bank</li>
            <li>• Network timeout</li>
            <li>• Transaction cancelled by user</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link
            to="/pricing"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-700 hover:bg-blue-800 rounded-xl text-white text-sm font-semibold transition-all"
          >
            <FiRefreshCw className="w-4 h-4" /> Try Again
          </Link>
          <Link
            to="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <FiArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>

        <p className="text-slate-600 text-xs">
          Need help?{' '}
          <a href="mailto:support@careerai.app" className="text-blue-700 hover:underline">
            Contact support
          </a>
        </p>
      </div>
    </div>
  );
}
