/** Media query of a system set to light mode */
export const LIGHT_SCHEME_QUERY = '(prefers-color-scheme: light)';

/**
 * Inline script run in <head> before React hydrates, so the page never flashes
 * the wrong theme: the visitor's saved choice wins, otherwise the system theme.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='light'||(t!=='dark'&&window.matchMedia('${LIGHT_SCHEME_QUERY}').matches))document.documentElement.classList.add('light');}catch(e){}`;
