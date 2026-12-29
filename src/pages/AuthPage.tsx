import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { AuthView } from '../types';
import { TeaminLogo } from '../components/ui';

const viewMeta: Record<
  AuthView,
  { illustration: string; alt: string; title: string; subtitle: string }
> = {
  signin: {
    illustration: '/assets/auth-signin.svg',
    alt: 'Open door welcoming you back',
    title: 'Welcome back',
    subtitle: 'Sign in to your team workspace.',
  },
  signup: {
    illustration: '/assets/auth-signup.svg',
    alt: 'Stacked building blocks',
    title: 'Create your account',
    subtitle: 'Start a workspace for your team.',
  },
  reset: {
    illustration: '/assets/auth-key.svg',
    alt: 'Golden key',
    title: 'Reset your password',
    subtitle: 'Enter the email you use for Teamin.',
  },
  inbox: {
    illustration: '/assets/auth-envelope.svg',
    alt: 'Envelope with message',
    title: 'Check your inbox',
    subtitle: 'If your account exists, a reset link is on its way.',
  },
  'new-password': {
    illustration: '/assets/auth-lock.svg',
    alt: 'Golden padlock',
    title: 'Choose a new password',
    subtitle: 'Enter and confirm your new password.',
  },
  'password-updated': {
    illustration: '/assets/auth-success.svg',
    alt: 'Verified checkmark badge',
    title: 'Password updated',
    subtitle: 'You can now sign in with your new password.',
  },
};

export const AuthPage: React.FC = () => {
  const { authView, setAuthView, login, register, pushToast } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const meta = viewMeta[authView];

  const switchView = (next: AuthView) => {
    setError('');
    setAuthView(next);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    login(email || 'adenike@teamin.com', false);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    register(fullName || 'Adenike Awoyinka', email || 'adenike@teamin.com');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    switchView('inbox');
  };

  const handleNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }
    setError('');
    switchView('password-updated');
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[39.3%_1fr] bg-white">
      {/* Left Brand Purple Illustration Panel (matches Authentication.svg exact ratio) */}
      <aside className="relative bg-[#752092] flex flex-col justify-between px-8 py-10 lg:px-14 lg:py-12 min-h-[260px] lg:min-h-screen overflow-hidden">
        <div className="hidden lg:block" />

        <div className="flex flex-col items-center justify-center flex-1 py-4">
          <img
            key={meta.illustration}
            src={meta.illustration}
            alt={meta.alt}
            className="w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[492px] h-auto animate-fade-in select-none"
          />
        </div>

        <p className="text-white/90 text-[13px] font-medium tracking-[0.01em] text-center lg:text-left">
          Task management &amp; accountability
        </p>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="flex flex-col items-center justify-center px-6 py-12 sm:px-12 lg:px-20 bg-white">
        <div className="w-full max-w-[440px] flex flex-col items-center animate-fade-in" key={authView}>
          <TeaminLogo height={38} className="mb-5" />

          <h1 className="text-[28px] sm:text-[32px] font-bold text-[#141B29] tracking-[-0.025em] text-center">
            {meta.title}
          </h1>
          <p className="text-[14px] text-[#605769] mt-1.5 text-center mb-7">
            {meta.subtitle}
          </p>

          {error && (
            <div className="w-full mb-4 px-4 py-2.5 rounded-lg bg-[#FBE7EA] text-[#AB4552] text-[13px] font-medium text-center">
              {error}
            </div>
          )}

          {authView === 'signin' && (
            <form onSubmit={handleSignIn} className="w-full space-y-4">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <button
                type="submit"
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer mt-1"
              >
                Sign in
              </button>

              <div className="flex flex-col items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => switchView('reset')}
                  className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
                <button
                  type="button"
                  onClick={() => switchView('signup')}
                  className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                >
                  Create a workspace
                </button>
              </div>
            </form>
          )}

          {authView === 'signup' && (
            <form onSubmit={handleSignUp} className="w-full space-y-4">
              <input
                type="text"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <button
                type="submit"
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer mt-1"
              >
                Create account
              </button>
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => switchView('signin')}
                  className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                >
                  Back to sign in
                </button>
              </div>
            </form>
          )}

          {authView === 'reset' && (
            <form onSubmit={handleReset} className="w-full space-y-4">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <button
                type="submit"
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer mt-1"
              >
                Send reset link
              </button>
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => switchView('signin')}
                  className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                >
                  Back to sign in
                </button>
              </div>
            </form>
          )}

          {authView === 'inbox' && (
            <div className="w-full flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => switchView('signin')}
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer"
              >
                Back to sign in
              </button>
              <button
                type="button"
                onClick={() =>
                  pushToast({
                    title: 'Reset link resent',
                    description: `A new link was sent to ${email || 'your inbox'}.`,
                    tone: 'info',
                  })
                }
                className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer mt-1"
              >
                Resend link
              </button>
              <button
                type="button"
                onClick={() => switchView('new-password')}
                className="text-[12px] text-[#777280] hover:text-[#752092] transition cursor-pointer mt-4 underline underline-offset-4"
              >
                Simulate opening reset link →
              </button>
            </div>
          )}

          {authView === 'new-password' && (
            <form onSubmit={handleNewPassword} className="w-full space-y-4">
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-[50px] px-4 rounded-[10px] border border-[#CBC5D0] text-[14px] text-[#141B29] placeholder-[#6B6675] outline-none focus:border-[#752092] focus:ring-3 focus:ring-[#752092]/12 transition"
              />
              <button
                type="submit"
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer mt-1"
              >
                Save password
              </button>
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => switchView('signin')}
                  className="text-[13px] font-semibold text-[#752092] hover:underline cursor-pointer"
                >
                  Back to sign in
                </button>
              </div>
            </form>
          )}

          {authView === 'password-updated' && (
            <div className="w-full">
              <button
                type="button"
                onClick={() => switchView('signin')}
                className="w-full h-[46px] rounded-[10px] bg-[#752092] hover:bg-[#61197a] text-white text-[14px] font-semibold transition cursor-pointer"
              >
                Continue to sign in
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
