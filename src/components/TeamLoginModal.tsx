import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { User, ShieldCheck, X, LogOut, Edit2, Volume2, Check, Mail, Building } from 'lucide-react';

interface TeamLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeamLoginModal: React.FC<TeamLoginModalProps> = ({ isOpen, onClose }) => {
  const {
    currentUser,
    logout,
    updateTeamMember,
    playNotificationChime,
    isAuthenticated,
  } = useStudio();

  const [isEditing, setIsEditing] = useState(false);
  const [formName, setFormName] = useState(currentUser?.name || 'Forward Diseño');
  const [formRole, setFormRole] = useState(currentUser?.role || 'Administración & Dirección General');
  const [soundPlayedNotice, setSoundPlayedNotice] = useState(false);

  if (!isOpen) return null;

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  const handleTestSound = () => {
    playNotificationChime();
    setSoundPlayedNotice(true);
    setTimeout(() => setSoundPlayedNotice(false), 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const initials = formName
      .split(' ')
      .map(n => n[0])
      .join('')
      .substring(0, 3)
      .toUpperCase();

    updateTeamMember({
      ...currentUser,
      name: formName.trim(),
      role: formRole.trim() || currentUser.role,
      initials: initials || 'FWD',
      email: 'fwdisenio@gmail.com',
    });

    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#202020] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#777777]/20 space-y-5 my-8 text-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#777777]/20 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#e58e26]/15 text-[#e58e26]">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Cuenta de Acceso
              </h2>
              <p className="text-xs text-[#888888]">
                Forward Diseño • Sesión autorizada en tiempo real
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#777777] hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            title="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="text-xs font-bold text-white uppercase tracking-wider mb-1">
              Editar Datos del Perfil
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#aaaaaa] mb-1.5">
                Nombre de la Cuenta
              </label>
              <input
                type="text"
                value={formName}
                onChange={e => setFormName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#141414] border border-[#777777]/30 focus:border-[#e58e26] rounded-xl text-xs sm:text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#aaaaaa] mb-1.5">
                Rol / Cargo
              </label>
              <input
                type="text"
                value={formRole}
                onChange={e => setFormRole(e.target.value)}
                className="w-full px-3 py-2 bg-[#141414] border border-[#777777]/30 focus:border-[#e58e26] rounded-xl text-xs sm:text-sm text-white outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3.5 py-1.5 text-xs text-[#888888] hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#e58e26] hover:bg-[#c87515] text-white rounded-xl text-xs font-bold transition-colors shadow-sm cursor-pointer"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            {/* User Profile Card */}
            <div className="p-4 rounded-xl border border-[#e58e26]/40 bg-[#e58e26]/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#e58e26] flex items-center justify-center font-black text-sm text-[#141414] shadow-md shrink-0">
                  {currentUser?.initials || 'FWD'}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white truncate">
                      {currentUser?.name || 'Forward Diseño'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#e58e26] text-white">
                      ACTIVA
                    </span>
                  </div>
                  <div className="text-xs text-[#bbbbbb] truncate">
                    {currentUser?.role || 'Administración & Dirección General'}
                  </div>
                  <div className="text-xs text-[#e58e26] font-mono flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3" />
                    <span>fwdisenio@gmail.com</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormName(currentUser?.name || 'Forward Diseño');
                  setFormRole(currentUser?.role || 'Administración & Dirección General');
                  setIsEditing(true);
                }}
                className="p-2 text-[#888888] hover:text-white hover:bg-[#2a2a2a] rounded-lg transition-colors cursor-pointer shrink-0"
                title="Editar nombre o cargo"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>

            {/* Account Status details */}
            <div className="p-3.5 bg-[#141414] rounded-xl border border-[#777777]/20 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#aaaaaa]">
                <span>Usuario Autorizado:</span>
                <span className="font-semibold text-white font-mono">fwdisenio@gmail.com</span>
              </div>
              <div className="flex items-center justify-between text-[#aaaaaa]">
                <span>Estado de Conexión:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>En línea (Firestore sincronizado)</span>
                </span>
              </div>
              <div className="flex items-center justify-between text-[#aaaaaa]">
                <span>Permisos:</span>
                <span className="text-[#e58e26] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Control Total del Estudio</span>
                </span>
              </div>
            </div>

            {/* Audio notifications & feedback */}
            <div className="flex items-center justify-between p-3 bg-[#141414] rounded-xl border border-[#777777]/20 text-xs">
              <div className="flex items-center gap-2 text-[#cccccc]">
                <Volume2 className="w-4 h-4 text-[#e58e26]" />
                <span>Sonido de notificaciones</span>
              </div>
              <button
                type="button"
                onClick={handleTestSound}
                className="px-2.5 py-1 text-[11px] font-semibold bg-[#242424] hover:bg-[#303030] text-white rounded-lg border border-[#777777]/30 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {soundPlayedNotice ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Sonando</span>
                  </>
                ) : (
                  <span>Probar</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-2 border-t border-[#777777]/20 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-[#777777]">
            <Building className="w-3.5 h-3.5 text-[#e58e26]" />
            <span>Forward Diseño S.H.</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </div>
  );
};
