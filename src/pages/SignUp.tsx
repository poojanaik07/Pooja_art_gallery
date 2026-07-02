import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User as UserIcon, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';

export const SignUp: React.FC = () => {
  const { signup, loginWithGoogle, navigate } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [formError, setFormError] = useState('');

  const passwordStrength = useMemo(() => {
    if (!password) return { label: 'Empty', score: 0, color: 'bg-neutral-100' };
    
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      return { label: 'Weak', score, color: 'bg-red-500' };
    } else if (score <= 4) {
      return { label: 'Moderate', score, color: 'bg-amber-500' };
    } else {
      return { label: 'Exceptional (Strong)', score, color: 'bg-emerald-500' };
    }
  }, [password]);

  const validateEmail = (val: string) => {
    if (!val) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) return 'Invalid email address';
    return '';
  };

  const validatePassword = (val: string) => {
    if (!val) return 'Password is required';
    if (val.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setFullNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setFormError('');

    let hasErrors = false;

    if (!fullName.trim()) {
      setFullNameError('Full name is required');
      hasErrors = true;
    }

    const emailVal = validateEmail(email);
    if (emailVal) {
      setEmailError(emailVal);
      hasErrors = true;
    }

    const passVal = validatePassword(password);
    if (passVal) {
      setPasswordError(passVal);
      hasErrors = true;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      hasErrors = true;
    }

    if (hasErrors) return;

    setIsLoading(true);
    const { error } = await signup(fullName, email, password);
    setIsLoading(false);

    if (error) {
      setFormError(error);
      return;
    }

    navigate('home');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 transition-colors duration-300 flex items-center justify-center p-4 py-16 font-sans">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between h-fit relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mb-6 text-center">
          <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-semibold">
            Collector Admission Registry
          </span>
          <h2 className="font-serif text-3xl font-medium tracking-wide text-neutral-900 dark:text-white mt-1 mb-1.5">
            Register Account
          </h2>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light">
            Create your account to browse and acquire fine arts.
          </p>
        </div>

        <AnimatePresence>
          {formError && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-3 bg-red-50 dark:bg-red-950/10 text-red-600 dark:text-red-450 text-[11px] rounded-xl border border-red-100 dark:border-red-900 flex items-center space-x-2 mb-4"
            >
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{formError}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (fullNameError) setFullNameError('');
                }}
                placeholder="e.g. Pooja Naik"
                className={`w-full pl-10 pr-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  fullNameError ? 'border-red-400' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>
            {fullNameError && <p className="text-[10px] text-red-500 font-mono mt-1 pl-2">{fullNameError}</p>}
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                placeholder="e.g. collector@POOJAgallery.com"
                className={`w-full pl-10 pr-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  emailError ? 'border-red-400' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>
            {emailError && <p className="text-[10px] text-red-500 font-mono mt-1 pl-2">{emailError}</p>}
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  passwordError ? 'border-red-400' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>
            {passwordError && <p className="text-[10px] text-red-500 font-mono mt-1 pl-2">{passwordError}</p>}

            {password && (
              <div className="mt-2.5 px-2 space-y-1.5 bg-neutral-50 dark:bg-neutral-850/50 p-2.5 rounded-xl border border-neutral-100 dark:border-neutral-800">
                <div className="flex justify-between items-center text-[9px] font-mono">
                  <span className="text-neutral-400">Security Strength:</span>
                  <span className={`font-bold uppercase ${
                    passwordStrength.label === 'Weak' ? 'text-red-500' : passwordStrength.label === 'Moderate' ? 'text-amber-500' : 'text-emerald-500'
                  }`}>{passwordStrength.label}</span>
                </div>
                <div className="grid grid-cols-5 gap-1 h-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-full rounded-sm transition-all duration-300 ${
                        i < passwordStrength.score ? passwordStrength.color : 'bg-neutral-200 dark:bg-neutral-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (confirmPasswordError) setConfirmPasswordError('');
                }}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  confirmPasswordError ? 'border-red-400' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>
            {confirmPasswordError && <p className="text-[10px] text-red-500 font-mono mt-1 pl-2">{confirmPasswordError}</p>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer transition-all flex items-center justify-center space-x-2 shadow-md disabled:opacity-50"
            id="signup-submit-btn"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-neutral-400 dark:border-neutral-600 border-t-white dark:border-t-neutral-900 rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Create Account</span>
              </>
            )}
          </button>

        </form>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-x-0 h-[1px] bg-neutral-150 dark:bg-neutral-850" />
          <span className="relative px-3 bg-white dark:bg-neutral-900 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            or
          </span>
        </div>

        <button
          onClick={async () => {
            setIsLoading(true);
            setFormError('');
            const { error } = await loginWithGoogle();
            setIsLoading(false);
            if (error) setFormError(error);
          }}
          className="w-full py-3 border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-300 text-xs font-medium tracking-widest uppercase rounded-full cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors flex items-center justify-center space-x-2"
          id="signup-google-btn"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="text-center mt-6 text-xs font-light text-neutral-400 dark:text-neutral-500">
          <span>Already have an account? </span>
          <button
            onClick={() => navigate('login')}
            className="text-amber-600 dark:text-amber-500 font-medium hover:underline cursor-pointer flex items-center justify-center space-x-1 mx-auto mt-1"
          >
            <span>Log In</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};
