
import React, { useState } from 'react';
export interface User {
    uid: string;
    email: string;
}

interface LoginProps {
    onLoginSuccess: (isAdmin: boolean, user: User) => void;
}

const ADMIN_EMAIL = "jaspreetkb08@gmail.com";

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // STRICT ADMIN CHECK
    if (isAdminMode && email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        setError("Access Restricted: This email is not authorized for Admin access.");
        setLoading(false);
        return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Mock network delay
      const mockUser: User = {
          uid: email.replace(/[^a-zA-Z0-9]/g, ''),
          email: email
      };
      
      // Save user to localStorage
      localStorage.setItem('lumina_user', JSON.stringify(mockUser));

      // Pass the role state and user up to App immediately
      onLoginSuccess(isAdminMode, mockUser);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        setError("Invalid email or password.");
      } else if (err.code === 'auth/email-already-in-use') {
        setError("Email already in use. Please sign in.");
      } else if (err.code === 'auth/weak-password') {
        setError("Password should be at least 6 characters.");
      } else {
        setError(err.message || "Authentication failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')]">
      <div className="w-full max-w-md bg-stone-900 border border-stone-800 p-8 rounded-sm shadow-2xl relative overflow-hidden animate-fade-in">
        
        {/* Decorative elements */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent ${isAdminMode ? 'via-red-700' : 'via-amber-700'} to-transparent opacity-50 transition-colors duration-500`}></div>
        
        <div className="flex flex-col items-center mb-6">
            <div className="relative w-16 h-16 flex items-center justify-center mb-4">
                 <div className="absolute inset-0 border border-stone-700 rounded-tr-xl rounded-bl-xl rotate-45"></div>
                 <svg className={`w-8 h-8 ${isAdminMode ? 'text-red-500' : 'text-amber-500'} relative z-10 transition-colors duration-300`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                 </svg>
            </div>
            <h1 className="text-3xl font-serif font-bold text-stone-100 tracking-tight text-center">
                {isRegistering ? "Join Lumina" : (isAdminMode ? "Admin Console" : "Lumina Library")}
            </h1>
            <p className="text-stone-500 font-serif italic mt-2">
                {isRegistering ? "Begin your literary journey" : "Enter the archives"}
            </p>
        </div>

        {/* Role Switcher - Available for both Login and Signup */}
        <div className="mb-6">
            {isRegistering && <p className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1 mb-2">Select Account Type</p>}
            <div className="flex bg-stone-950 p-1 rounded-sm border border-stone-800">
                <button
                    type="button"
                    onClick={() => { setIsAdminMode(false); setError(null); }}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-all ${!isAdminMode ? 'bg-stone-800 text-stone-200 shadow-sm' : 'text-stone-500 hover:text-stone-300'}`}
                >
                    Reader
                </button>
                <button
                    type="button"
                    onClick={() => { setIsAdminMode(true); setError(null); }}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-all ${isAdminMode ? 'bg-stone-800 text-red-500 shadow-sm' : 'text-stone-500 hover:text-stone-300'}`}
                >
                    Librarian (Admin)
                </button>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="bg-red-900/20 border border-red-900/50 text-red-400 text-sm p-3 rounded-sm text-center font-serif">
                    {error}
                </div>
            )}
            
            <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Email</label>
                <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 p-3 rounded-sm focus:border-amber-700 focus:outline-none transition-colors font-serif text-lg"
                    placeholder="name@example.com"
                />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Password</label>
                <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 text-stone-200 p-3 rounded-sm focus:border-amber-700 focus:outline-none transition-colors font-serif text-lg"
                    placeholder="••••••••"
                />
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className={`w-full text-white font-serif font-bold text-lg py-3 rounded-sm shadow-lg transition-all transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-4
                    ${isAdminMode ? 'bg-red-900 hover:bg-red-800' : 'bg-amber-800 hover:bg-amber-700'}
                `}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Processing...
                    </span>
                ) : (
                    isRegistering ? (isAdminMode ? "Register as Admin" : "Create Reader Account") : (isAdminMode ? "Access Dashboard" : "Open Library")
                )}
            </button>
        </form>

        <div className="mt-8 text-center border-t border-stone-800 pt-6">
            <button 
                onClick={() => { setIsRegistering(!isRegistering); setError(null); setIsAdminMode(false); }}
                className="text-stone-500 hover:text-amber-500 transition-colors text-sm font-serif italic underline underline-offset-4 decoration-stone-800 hover:decoration-amber-500"
            >
                {isRegistering ? "Already have a library card? Sign in" : "No account? Apply for a library card"}
            </button>
        </div>

      </div>
    </div>
  );
};

export default Login;
