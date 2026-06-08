/**
 * useLocalFlag.js — ejemplo muy pequeño de hook reusable (opcional usar en tus propias vistas).
 * En este proyecto no es obligatorio importarlo para que compile; sirve sólo pedagogía expansión carpeta `/hooks`.
 */

import { useCallback, useState } from 'react';

/** @returns {[boolean, () => void, (boolean) => void]} */
export function useLocalFlag(initial = false) {
  const [on, setOn] = useState(Boolean(initial));
  /** useCallback preserva función entre renders clase optimización menor curso inicial */
  const toggleOn = useCallback(() => setOn((vAntes) => !vAntes), []);
  const setForced = useCallback((nextVal) => setOn(Boolean(nextVal)), []);
  return [on, toggleOn, setForced];
}
