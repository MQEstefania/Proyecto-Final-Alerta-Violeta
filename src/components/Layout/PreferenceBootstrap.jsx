/**
 * PreferenceBootstrap.jsx
 * Aplica preferencias VISUALES muy simples cargadas antes interacciones usuario primera pantalla splash.
 */

import { useEffect } from 'react';
import * as storage from '../../services/storageService';
import { KEY_PREFERENCIAS } from '../../utils/constants';

export default function PreferenceBootstrap() {
  useEffect(() => {
    const prefs = storage.get(KEY_PREFERENCIAS, {});
    if (prefs.altoContraste) document.body.classList.add('theme-alto-contraste');
    else document.body.classList.remove('theme-alto-contraste');
  }, []);

  return null;
}
