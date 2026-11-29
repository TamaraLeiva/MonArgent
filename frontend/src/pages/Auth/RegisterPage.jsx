import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Loader2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout';
import { usePreferences } from '../../context/PreferencesContext';

const inputCls =
  'w-full rounded-xl bg-[#0a1525] border border-[#243a5c] text-white px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/30 transition';

const RegisterPage = () => {
  const { register } = useAuth();
  const { t } = usePreferences();
  const [params] = useSearchParams();

  const [name, setName] = useState('');
  const [email, setEmail] = useState(params.get('email') || '');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const canSubmit = termsAccepted && privacyAccepted && !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!termsAccepted || !privacyAccepted) {
      setErrorMsg(t('auth.mustAcceptLegal'));
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ name, email, termsAccepted, privacyAccepted });
    } catch (error) {
      const message = error.response?.data?.message || t('auth.registerError');
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      backTo="/login"
      backLabel={t('auth.backToLogin')}
      title={t('auth.registerTitle')}
      subtitle={t('auth.registerSubtitle')}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm text-slate-400 mb-1.5">{t('auth.name')}</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('auth.namePlaceholder')}
            className={inputCls}
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-1.5">{t('auth.email')}</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('auth.emailPlaceholder')}
            className={inputCls}
          />
        </div>

        <div className="space-y-3 rounded-xl border border-[#243a5c] bg-[#0a1525]/60 px-4 py-3">
          <label className="flex items-start gap-3 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#243a5c] bg-[#0a1525] text-amber-400 focus:ring-amber-400/40"
              required
            />
            <span>
              {t('auth.acceptTerms')}{' '}
              <Link to="/terminos" target="_blank" rel="noreferrer" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
                {t('auth.termsLink')}
              </Link>
            </span>
          </label>

          <label className="flex items-start gap-3 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#243a5c] bg-[#0a1525] text-amber-400 focus:ring-amber-400/40"
              required
            />
            <span>
              {t('auth.acceptPrivacy')}{' '}
              <Link to="/privacidad" target="_blank" rel="noreferrer" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
                {t('auth.privacyAndSecurity')}
              </Link>
            </span>
          </label>
        </div>

        {errorMsg && (
          <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/25 px-4 py-3 rounded-xl">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full bg-gradient-to-r from-amber-400 to-[#E8B923] text-slate-900 font-semibold py-3.5 rounded-xl shadow-[0_4px_24px_rgba(232,185,35,0.25)] hover:brightness-110 active:scale-[0.99] transition-all flex justify-center items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : t('auth.sendCode')}
        </button>
      </form>

      <p className="text-center auth-footer-link mt-5">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="text-amber-400 font-semibold hover:text-amber-300 transition-colors">
          {t('auth.loginHere')}
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
