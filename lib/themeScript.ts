// Inlined in app/layout.tsx: applies a saved blue theme before first paint.
export const THEME_SCRIPT =
  "try{if(localStorage.getItem('jarvis-theme')==='blue'&&location.pathname.indexOf('/arhan')!==0)document.documentElement.dataset.theme='blue';}catch(e){}";
