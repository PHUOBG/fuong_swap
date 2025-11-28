import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownUp, Wallet, Settings, Info, Copy, Check, RefreshCw, History } from 'lucide-react';

// --- Types ---
type SwapDirection = 'SOL_TO_PHUONG' | 'PHUONG_TO_SOL';

interface Transaction {
  id: string;
  type: SwapDirection;
  amountIn: string;
  amountOut: string;
  timestamp: string;
  status: 'Success' | 'Pending';
}

// --- Constants ---
const EXCHANGE_RATE = 100; // 1 SOL = 100 PHUONG
const INITIAL_POOL_SOL = 10;
const INITIAL_POOL_PHUONG = 1000;

// --- Components ---

const Button = ({ children, onClick, disabled, className = "", variant = "primary" }: any) => {
  const baseStyle = "w-full font-bold rounded-xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-pink-500 hover:bg-pink-600 text-white shadow-lg shadow-pink-500/30 disabled:bg-pink-300",
    secondary: "bg-pink-100 hover:bg-pink-200 text-pink-600 disabled:bg-gray-100 disabled:text-gray-400",
    outline: "border-2 border-pink-500 text-pink-500 hover:bg-pink-50"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className} py-3 px-4`}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = "" }: any) => (
  <div className={`bg-white rounded-3xl shadow-xl border border-pink-100 p-6 ${className}`}>
    {children}
  </div>
);

const App = () => {
  // State
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [direction, setDirection] = useState<SwapDirection>('SOL_TO_PHUONG');
  const [amountIn, setAmountIn] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'swap' | 'history'>('swap');
  const [toast, setToast] = useState<{msg: string, type: 'success' | 'error'} | null>(null);
  const [history, setHistory] = useState<Transaction[]>([]);

  // Pool State (Simulated)
  const [poolSol, setPoolSol] = useState(INITIAL_POOL_SOL);
  const [poolPhuong, setPoolPhuong] = useState(INITIAL_POOL_PHUONG);
  
  // User Balance State (Simulated)
  const [userSol, setUserSol] = useState(5.0);
  const [userPhuong, setUserPhuong] = useState(0);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleConnect = () => {
    if (!walletConnected) {
      setLoading(true);
      setTimeout(() => {
        setWalletConnected(true);
        setWalletAddress("8xzt...3k9a");
        setLoading(false);
        showToast("Wallet connected successfully!", 'success');
      }, 800);
    } else {
      setWalletConnected(false);
      setWalletAddress("");
      showToast("Wallet disconnected", 'success');
    }
  };

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
  };

  const getAmountOut = (amt: number) => {
    if (direction === 'SOL_TO_PHUONG') return amt * EXCHANGE_RATE;
    return amt / EXCHANGE_RATE;
  };

  const computedAmountOut = amountIn ? getAmountOut(parseFloat(amountIn)) : 0;

  const handleSwap = () => {
    if (!amountIn || parseFloat(amountIn) <= 0) return;
    if (!walletConnected) {
      showToast("Please connect wallet first", 'error');
      return;
    }

    const val = parseFloat(amountIn);
    
    // Safety Checks
    if (direction === 'SOL_TO_PHUONG') {
      if (val > userSol) {
        showToast("Insufficient SOL balance", 'error');
        return;
      }
      if (val * EXCHANGE_RATE > poolPhuong) {
        showToast("Insufficient Liquidity in Pool", 'error');
        return;
      }
    } else {
      if (val > userPhuong) {
        showToast("Insufficient PHUONG balance", 'error');
        return;
      }
      if (val / EXCHANGE_RATE > poolSol) {
        showToast("Insufficient Liquidity in Pool", 'error');
        return;
      }
    }

    setLoading(true);
    // Simulate Blockchain Transaction
    setTimeout(() => {
      // Logic Update
      if (direction === 'SOL_TO_PHUONG') {
        setUserSol(prev => prev - val);
        setUserPhuong(prev => prev + (val * EXCHANGE_RATE));
        setPoolSol(prev => prev + val);
        setPoolPhuong(prev => prev - (val * EXCHANGE_RATE));
      } else {
        setUserPhuong(prev => prev - val);
        setUserSol(prev => prev + (val / EXCHANGE_RATE));
        setPoolPhuong(prev => prev + val);
        setPoolSol(prev => prev - (val / EXCHANGE_RATE));
      }
      
      // History Update (Bonus Feature)
      const newTx: Transaction = {
        id: Math.random().toString(36).substring(7),
        type: direction,
        amountIn: val.toString(),
        amountOut: (direction === 'SOL_TO_PHUONG' ? val * EXCHANGE_RATE : val / EXCHANGE_RATE).toFixed(4),
        timestamp: new Date().toLocaleTimeString(),
        status: 'Success'
      };
      setHistory(prev => [newTx, ...prev]);

      setLoading(false);
      setAmountIn("");
      showToast("Swap successful! Transaction confirmed.", 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-20 bg-pink-50">
      {/* Navbar */}
      <nav className="flex flex-col md:flex-row justify-between items-center p-6 max-w-3xl mx-auto gap-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-pink-200">
            P
          </div>
          <span className="font-bold text-2xl text-pink-900 tracking-tight">Phuong Swap</span>
        </div>
        
        <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm">
          {[
            { id: 'swap', icon: RefreshCw, label: 'Swap' },
            { id: 'history', icon: History, label: 'History' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setTab(item.id as any)}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors text-sm ${tab === item.id ? 'bg-pink-100 text-pink-600' : 'text-gray-500 hover:text-pink-500'}`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>

        <button 
          onClick={handleConnect}
          className={`px-6 py-2 rounded-xl font-bold transition-all shadow-md whitespace-nowrap ${
            walletConnected 
            ? 'bg-white text-pink-600 border border-pink-200 hover:bg-pink-50' 
            : 'bg-gray-900 text-white hover:bg-gray-800'
          }`}
        >
          {loading && !walletConnected ? "Connecting..." : walletConnected ? walletAddress : "Connect Wallet"}
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-xl mx-auto mt-6 px-4">
        
        {/* Toast Notification */}
        {toast && (
          <div className={`fixed top-24 right-6 p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce z-50 ${toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
            {toast.type === 'success' ? <Check size={20} /> : <Info size={20} />}
            <span className="font-medium">{toast.msg}</span>
          </div>
        )}

        {/* --- SWAP TAB --- */}
        {tab === 'swap' && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <Card className="relative overflow-visible z-10">
              <div className="flex justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-700">Swap Tokens</h2>
                <div className="flex items-center gap-2 text-pink-500 bg-pink-50 px-3 py-1 rounded-full text-sm font-medium cursor-pointer hover:bg-pink-100 transition-colors group">
                  <Settings size={16} className="group-hover:rotate-90 transition-transform"/>
                  <span>0.5% Slippage</span>
                </div>
              </div>

              {/* Input Token */}
              <div className="bg-pink-50 p-4 rounded-2xl mb-2 border border-pink-100 focus-within:border-pink-300 transition-colors">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500 text-sm font-medium">You pay</span>
                  <span className="text-gray-500 text-sm font-medium">
                     Balance: {walletConnected ? (direction === 'SOL_TO_PHUONG' ? userSol.toFixed(4) : userPhuong.toFixed(2)) : '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <input 
                    type="number" 
                    placeholder="0.0"
                    value={amountIn}
                    onChange={(e) => setAmountIn(e.target.value)}
                    className="bg-transparent text-4xl font-bold text-gray-800 outline-none w-full placeholder-gray-300"
                  />
                  <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-pink-100 shrink-0 min-w-[120px] justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold ${direction === 'SOL_TO_PHUONG' ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-pink-500'}`}>
                        {direction === 'SOL_TO_PHUONG' ? '$' : 'P'}
                        </div>
                        <span className="font-bold text-gray-700">{direction === 'SOL_TO_PHUONG' ? 'SOL' : 'PHUONG'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Switch Button */}
              <div className="relative h-4 z-20">
                <button 
                  onClick={() => {
                    setDirection(prev => prev === 'SOL_TO_PHUONG' ? 'PHUONG_TO_SOL' : 'SOL_TO_PHUONG');
                    setAmountIn("");
                  }}
                  className="absolute left-1/2 -translate-x-1/2 -top-5 bg-white p-2 rounded-xl border-4 border-pink-50 text-pink-500 hover:text-pink-600 hover:scale-110 transition-transform shadow-sm"
                >
                  <ArrowDownUp size={20} strokeWidth={3} />
                </button>
              </div>

              {/* Output Token */}
              <div className="bg-pink-50 p-4 rounded-2xl mt-2 border border-pink-100">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500 text-sm font-medium">You receive</span>
                  <span className="text-gray-500 text-sm font-medium">
                    Balance: {walletConnected ? (direction === 'SOL_TO_PHUONG' ? userPhuong.toFixed(2) : userSol.toFixed(4)) : '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <input 
                    type="text" 
                    readOnly
                    value={computedAmountOut > 0 ? computedAmountOut.toFixed(4) : ""}
                    placeholder="0.0"
                    className="bg-transparent text-4xl font-bold text-gray-800 outline-none w-full placeholder-gray-300"
                  />
                  <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-pink-100 shrink-0 min-w-[120px] justify-between">
                     <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs text-white font-bold ${direction === 'PHUONG_TO_SOL' ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-pink-500'}`}>
                        {direction === 'PHUONG_TO_SOL' ? '$' : 'P'}
                        </div>
                        <span className="font-bold text-gray-700">{direction === 'PHUONG_TO_SOL' ? 'SOL' : 'PHUONG'}</span>
                     </div>
                  </div>
                </div>
              </div>

              {/* Rate Info */}
              <div className="mt-4 flex justify-between items-center text-sm text-gray-500 px-2 bg-white p-3 rounded-lg border border-pink-50">
                <span className="flex items-center gap-1">Exchange Rate</span>
                <span className="font-medium text-pink-600">
                  1 SOL ≈ {EXCHANGE_RATE} PHUONG
                </span>
              </div>

              {/* Action Button */}
              <div className="mt-6">
                <Button 
                  onClick={handleSwap} 
                  disabled={loading}
                >
                  {loading ? <RefreshCw className="animate-spin" /> : <Wallet size={20} />}
                  {loading 
                    ? "Confirming Transaction..." 
                    : !walletConnected 
                      ? "Connect Wallet" 
                      : !amountIn 
                        ? "Enter Amount" 
                        : "Swap Now"}
                </Button>
              </div>
            </Card>

            {/* Pool Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-pink-100">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Total Liquidity (SOL)</p>
                <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-bold text-gray-800">{poolSol.toFixed(2)}</p>
                    <span className="text-xs text-gray-400">SOL</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-pink-100">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Total Liquidity (PHUONG)</p>
                <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-bold text-pink-500">{poolPhuong.toLocaleString()}</p>
                    <span className="text-xs text-gray-400">PHUONG</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- HISTORY TAB (Bonus) --- */}
        {tab === 'history' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <Card>
              <h2 className="text-xl font-bold text-gray-700 mb-6 flex items-center gap-2">
                <History className="text-pink-500" /> Transaction History
              </h2>
              {history.length === 0 ? (
                 <div className="text-center py-12 text-gray-400">
                    <RefreshCw className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>No transactions yet.</p>
                    <p className="text-xs mt-1">Make a swap to see it appear here.</p>
                 </div>
              ) : (
                <div className="space-y-3">
                  {history.map((tx) => (
                    <div key={tx.id} className="flex justify-between items-center p-4 bg-pink-50 rounded-xl border border-pink-100">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${tx.type === 'SOL_TO_PHUONG' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                          {tx.type === 'SOL_TO_PHUONG' ? <ArrowDownUp size={16} /> : <ArrowDownUp size={16} />}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 text-sm">
                            {tx.type === 'SOL_TO_PHUONG' ? 'SOL → PHUONG' : 'PHUONG → SOL'}
                          </p>
                          <p className="text-xs text-gray-500">{tx.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">
                           {tx.type === 'SOL_TO_PHUONG' ? `+${tx.amountOut} PHUONG` : `+${tx.amountOut} SOL`}
                        </p>
                        <p className="text-xs text-green-600 font-medium">Completed</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
        
        <p className="text-center text-gray-400 text-xs mt-8 pb-4">
          DSUC Bounty Submission • Phuong Swap
        </p>
      </main>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);