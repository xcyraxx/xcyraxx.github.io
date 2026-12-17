export const THEME_STORAGE_KEY = "xcyraxx-theme";

/** Inline script that sets the theme class before first paint (default: dark). */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var d=t!=='light';document.documentElement.classList.toggle('dark',d);}catch(e){document.documentElement.classList.add('dark');}})();`;

/** Inline script that holds entrance animations until the preloader reveals. */
export const preloaderInitScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.setAttribute('data-preloader','active');}catch(e){}})();`;
