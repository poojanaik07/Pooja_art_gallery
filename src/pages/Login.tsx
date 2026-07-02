import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Sparkles, LogIn, ChevronRight } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, loginWithGoogle, forgotPassword, navigate } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  // Validation errors state
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState(false);

  const handleValidateEmail = (val: string) => {
    if (!val) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      return 'Invalid email formatting';
    }
    return '';
  };

  const handleValidatePassword = (val: string) => {
    if (!val) {
      return 'Password is required';
    }
    if (val.length < 6) {
      return 'Password must be at least 6 characters';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setForgotPasswordSuccess(false);

    const eErr = handleValidateEmail(email);
    const pErr = handleValidatePassword(password);

    if (eErr || pErr) {
      setEmailError(eErr);
      setPasswordError(pErr);
      return;
    }

    setIsLoading(true);
    const { error } = await login(email, password);
    setIsLoading(false);

    if (error) {
      setFormError(error);
      return;
    }

    navigate('home');
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setEmailError('Please enter your email to recover your credentials');
      return;
    }
    setEmailError('');
    setIsLoading(true);
    const { error } = await forgotPassword(email);
    setIsLoading(false);

    if (error) {
      setFormError(error);
      return;
    }

    setForgotPasswordSuccess(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 transition-colors duration-300 flex items-center justify-center p-4 py-16 font-sans">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between h-fit relative overflow-hidden"
      >
        {/* Background radial soft light for aesthetic */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mb-6 text-center">
          <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-semibold">
            Member Access Portal
          </span>
          <h2 className="font-serif text-3xl font-medium tracking-wide text-neutral-900 dark:text-white mt-1 mb-1.5">
            Log In to Pooja Gallery
          </h2>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light">
            Enter your details to manage your physical canvas orders.
          </p>
        </div>

        {/* Validation Errors banner */}
        <AnimatePresence>
          {formError && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-3.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs rounded-xl border border-red-200 dark:border-red-900 flex items-center space-x-2 mb-6"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </motion.div>
          )}

          {forgotPasswordSuccess && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl border border-emerald-200 dark:border-emerald-900 flex items-center space-x-2 mb-6"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>A luxury credential recovery code was sent to your email.</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Address */}
          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1.5 block">
              Private Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(handleValidateEmail(e.target.value));
                }}
                placeholder="e.g. collector@POOJAgallery.com"
                className={`w-full pl-10 pr-4 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  emailError ? 'border-red-400 focus:border-red-500' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-4" />
            </div>
            {emailError && <p className="text-[10px] text-red-500 font-mono mt-1.5 pl-2">{emailError}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                Security Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-[10px] font-mono tracking-wider text-amber-600 hover:text-amber-500 transition-colors cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(handleValidatePassword(e.target.value));
                }}
                placeholder="••••••••"
                className={`w-full pl-10 pr-10 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-850 border rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 transition-colors ${
                  passwordError ? 'border-red-400 focus:border-red-500' : 'border-neutral-200 dark:border-neutral-800'
                }`}
              />
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-4" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError && <p className="text-[10px] text-red-500 font-mono mt-1.5 pl-2">{passwordError}</p>}
          </div>

          {/* Remember Me Toggle */}
          <div className="flex items-center space-x-2 pt-1">
            <input
              type="checkbox"
              id="remember-me"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="accent-amber-600 w-3.5 h-3.5 cursor-pointer rounded-sm bg-neutral-100"
            />
            <label htmlFor="remember-me" className="text-xs font-light text-neutral-500 dark:text-neutral-400 cursor-pointer select-none">
              Remember my device coordinates
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer transition-all flex items-center justify-center space-x-2 shadow-md disabled:opacity-50"
            id="login-submit-btn"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-neutral-400 dark:border-neutral-600 border-t-white dark:border-t-neutral-900 rounded-full animate-spin" />
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Enter Gallery Portal</span>
              </>
            )}
          </button>

        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-x-0 h-[1px] bg-neutral-150 dark:bg-neutral-850" />
          <span className="relative px-3 bg-white dark:bg-neutral-900 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            or shorthand pathway
          </span>
        </div>

        {/* Continue with Google */}
        <button
          onClick={async () => {
            setIsLoading(true);
            setFormError('');
            const { error } = await loginWithGoogle();
            setIsLoading(false);
            if (error) setFormError(error);
          }}
          className="w-full py-3 border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-300 text-xs font-medium tracking-widest uppercase rounded-full cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors flex items-center justify-center space-x-2"
          id="login-google-btn"
        >
          {/* Custom Google Vector Logo simulation */}
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Footer Link */}
        <div className="text-center mt-8 text-xs font-light text-neutral-400 dark:text-neutral-500">
          <span>Are you a new collector? </span>
          <button
            onClick={() => navigate('signup')}
            className="text-amber-600 dark:text-amber-500 font-medium hover:underline cursor-pointer flex items-center justify-center space-x-1 mx-auto mt-1"
          >
            <span>Create a private account</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};
