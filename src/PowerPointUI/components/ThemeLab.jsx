import React, { useState, useEffect, useRef } from 'react';

const themes = [
  {
    id: 'dark',
    name: 'Oscuro',
    bg: 'bg-slate-900',
    dot: 'bg-slate-900',
    text: 'text-white',
    accent: 'bg-orange-500',
    title: 'text-white shadow-sm'
  },
  {
    id: 'blue',
    name: 'Azul',
    bg: 'bg-blue-900',
    dot: 'bg-blue-900',
    text: 'text-blue-100',
    accent: 'bg-sky-400',
    title: 'text-cyan-300 drop-shadow-[0_2px_10px_rgba(103,232,249,0.4)]'
  },
  {
    id: 'light',
    name: 'Claro',
    bg: 'bg-orange-50',
    dot: 'bg-orange-50',
    text: 'text-orange-900',
    accent: 'bg-orange-600',
    title: 'text-orange-600'
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    bg: 'bg-emerald-900',
    dot: 'bg-emerald-900',
    text: 'text-emerald-100',
    accent: 'bg-emerald-400',
    title: 'text-lime-400 drop-shadow-[0_2px_10px_rgba(163,230,53,0.4)]'
  }
];

export default function ThemeLab() {
  const [activeTheme, setActiveTheme] = useState(themes[0]);
  const [announcement, setAnnouncement] = useState('');
  const announceTimeoutRef = useRef(null);

  // Cargar tema guardado al montar (solo cliente)
  useEffect(() => {
    const savedThemeId = localStorage.getItem('themeLabActiveTheme');
    if (savedThemeId) {
      const found = themes.find(t => t.id === savedThemeId);
      if (found) setActiveTheme(found);
    }
  }, []);

  // Guardar tema al cambiar
  const handleThemeChange = (theme) => {
    if (theme.id === activeTheme.id) return;
    setActiveTheme(theme);
    localStorage.setItem('themeLabActiveTheme', theme.id);
    // Anunciar cambio para lectores de pantalla
    setAnnouncement(`Tema cambiado a ${theme.name}`);
    if (announceTimeoutRef.current) clearTimeout(announceTimeoutRef.current);
    announceTimeoutRef.current = setTimeout(() => setAnnouncement(''), 1000);
  };

  // Limpiar timeout al desmontar
  useEffect(() => {
    return () => {
      if (announceTimeoutRef.current) clearTimeout(announceTimeoutRef.current);
    };
  }, []);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl">
      <h3 className="font-bold text-slate-800 mb-6 text-xl flex items-center gap-2 font-display">
        Laboratorio de Temas
      </h3>

      {/* Grupo de selectores de tema con mejor accesibilidad */}
      <div
        role="group"
        aria-label="Selector de tema visual"
        className="flex flex-wrap gap-4 mb-6 items-start"
      >
        {themes.map((theme) => (
          <div key={theme.id} className="flex flex-col items-center gap-1">
            <button
              onClick={() => handleThemeChange(theme)}
              className={`
                w-10 h-10 rounded-full border-2 border-white shadow-md 
                transition-all duration-200 ease-out
                hover:scale-110 active:scale-95
                focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2
                ${theme.dot}
                ${activeTheme.id === theme.id ? 'ring-2 ring-orange-400 ring-offset-2' : ''}
              `}
              aria-label={`Seleccionar tema ${theme.name}`}
              aria-current={activeTheme.id === theme.id ? 'true' : 'false'}
            />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 select-none">
              {theme.name}
            </span>
          </div>
        ))}
      </div>

      {/* Región viva para anunciar cambios a lectores de pantalla */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Vista previa del tema */}
      <div
        className={`
          w-full min-h-[240px] p-6 rounded-xl flex flex-col justify-center 
          transition-all duration-500 ease-out shadow-2xl overflow-hidden
          border border-white/10
          ${activeTheme.bg}
        `}
      >
        <h4 className={`
          text-3xl font-bold mb-3 transition-all duration-500
          ${activeTheme.id === 'dark' ? 'text-white' : activeTheme.title}
        `}>
          Título de la Diapositiva
        </h4>
        <div className={`w-12 h-1 mb-4 rounded-full transition-all duration-500 ${activeTheme.accent}`} />
        <p className={`text-sm opacity-90 transition-colors duration-500 leading-relaxed max-w-sm ${activeTheme.text}`}>
          Los temas globales aseguran consistencia en toda tu presentación,
          aplicando una identidad visual coherente en cada diapositiva automáticamente.
        </p>
      </div>
    </div>
  );
}