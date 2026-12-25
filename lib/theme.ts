export const THEME_KEY = "theme";

/** Runs in the document head so a saved light theme applies before first paint. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;
