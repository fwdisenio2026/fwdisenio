import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { UnkeLogo } from './UnkeLogo';
import { ParticleBackground } from './ParticleBackground';
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck, Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const {
    loginWithGoogle,
    loginWithEmail,
    resetPassword,
    inactivityLoggedOut,
    clearInactivityNotice,
  } = useStudio();

  const [email, setEmail] = useState('fwdisenio@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setError(null);
    setResetNotice(null);
    clearInactivityNotice();

    try {
      const res = await loginWithGoogle();
      if (!res.success) {
        setError(res.error || 'No se pudo iniciar sesión con Google.');
      }
    } catch (err: any) {
      setError(err?.message || 'Error inesperado al iniciar sesión con Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Por favor completá tu correo y contraseña.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResetNotice(null);
    clearInactivityNotice();

    try {
      const res = await loginWithEmail(email, password);
      if (!res.success) {
        setError(res.error || 'Credenciales incorrectas');
      }
    } catch (err: any) {
      setError(err?.message || 'Error inesperado al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setError(null);
    setResetNotice(null);
    setIsResetting(true);
    try {
      const res = await resetPassword(email);
      if (res.success) {
        setResetNotice(
          'Te enviamos un enlace para restablecer la contraseña a fwdisenio@gmail.com. Revisá tu bandeja de entrada o spam.'
        );
      } else {
        setError(res.error || 'No se pudo enviar el correo de recuperación.');
      }
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#141414] text-[#ffffff] flex flex-col items-center justify-center p-4 selection:bg-[#e58e26] selection:text-white overflow-hidden">
      {/* Animated Brand Particles in Background */}
      <ParticleBackground />

      {/* Subtle Radial Gradient Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,142,38,0.12)_0,transparent_75%)] pointer-events-none z-0" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Brand Card / Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center">
            <UnkeLogo className="h-10 sm:h-12 w-auto text-white drop-shadow-md" />
          </div>
          <p className="text-xs text-[#888888] font-medium tracking-wide">
            Forward Diseño (FWD) • Acceso Exclusivo de Equipo
          </p>
        </div>

        {/* Login Box */}
        <div className="bg-[#202020]/95 backdrop-blur-md border border-[#777777]/25 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5">
          {inactivityLoggedOut && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <span className="font-bold block text-white">Sesión cerrada por inactividad</span>
                <span>Por seguridad, la sesión se cerró tras 5 minutos de inactividad. Ingresá nuevamente para continuar.</span>
              </div>
            </div>
          )}

          {/* Account Indicator */}
          <div className="p-3 bg-[#171717] rounded-xl border border-[#777777]/25 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#e58e26] flex items-center justify-center text-[#141414] font-black text-xs shrink-0 shadow-sm">
              FWD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>Cuenta Autorizada</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[11px] text-[#e58e26] font-mono truncate">
                fwdisenio@gmail.com
              </p>
            </div>
          </div>

          {/* Primary Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isGoogleLoading || isLoading || isResetting}
            className="w-full py-3 px-4 bg-white hover:bg-slate-100 disabled:opacity-50 text-[#141414] rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all shadow-lg active:scale-[0.99] cursor-pointer"
          >
            {isGoogleLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#141414]" />
                <span>Conectando con Google...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.37 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Ingresar con Google (fwdisenio@gmail.com)</span>
              </>
            )}
          </button>

          {/* Divider */}
          <div className="relative flex items-center py-0.5">
            <div className="flex-grow border-t border-[#777777]/25" />
            <span className="shrink mx-3 text-[11px] text-[#777777] uppercase tracking-wider font-semibold">
              o con correo y contraseña
            </span>
            <div className="flex-grow border-t border-[#777777]/25" />
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#aaaaaa] mb-1.5">
                Usuario / Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#777777]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                  placeholder="fwdisenio@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#141414] border border-[#777777]/30 focus:border-[#e58e26] focus:ring-1 focus:ring-[#e58e26] rounded-xl text-xs sm:text-sm text-white placeholder-[#555555] outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#aaaaaa] mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#777777]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                  autoFocus
                  placeholder="Ingresá tu contraseña"
                  className="w-full pl-9 pr-10 py-2.5 bg-[#141414] border border-[#777777]/30 focus:border-[#e58e26] focus:ring-1 focus:ring-[#e58e26] rounded-xl text-xs sm:text-sm text-white placeholder-[#555555] outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#777777] hover:text-white transition-colors focus-visible:outline-none cursor-pointer"
                  title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {resetNotice && (
              <div className="flex items-start gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>{resetNotice}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || isResetting}
              className="w-full py-2.5 px-4 bg-[#e58e26] hover:bg-[#c87515] disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all shadow-lg hover:shadow-[#e58e26]/25 active:scale-[0.99] cursor-pointer mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verificando credenciales...</span>
                </>
              ) : (
                <>
                  <span>Ingresar a Forward Diseño</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={handleResetPassword}
                disabled={isLoading || isResetting}
                className="text-[11px] text-[#888888] hover:text-[#e58e26] transition-colors cursor-pointer disabled:opacity-50"
              >
                {isResetting ? 'Enviando correo de recuperación...' : '¿Olvidaste tu contraseña? Restablecer contraseña'}
              </button>
            </div>
          </form>
        </div>

        {/* Security Notice */}
        <div className="flex items-center justify-center gap-2 text-center text-[11px] text-[#777777]">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Acceso seguro y encriptado • Firebase Authentication</span>
        </div>
      </div>
    </div>
  );
};
