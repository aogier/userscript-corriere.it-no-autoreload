// ==UserScript==
// @name         corriere.it no auto-reload
// @namespace    https://github.com/aogier/userscript-corriere.it-no-autoreload
// @supportURL   https://github.com/aogier/userscript-corriere.it-no-autoreload/issues
// @updateURL    https://github.com/aogier/userscript-corriere.it-no-autoreload/raw/main/bypass-paywalls-tampermonkey.user.js
// @downloadURL  https://github.com/aogier/userscript-corriere.it-no-autoreload/raw/main/bypass-paywalls-tampermonkey.user.js
// @version      1.1.0
// @license      MIT; https://opensource.org/license/mit
// @description  Block autoreloading on corriere.it pages
// @author       aogier (https://github.com/aogier)
// @match        *://*.corriere.it/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

const script = document.createElement("script");
script.textContent = `(function () {

  const _pushState = history.pushState.bind(history);
  history.pushState = function (state, title, url) {
    if (url && String(url).includes('refresh_ce')) {
      console.log('[no-autoreload] pushState blocked');
      return;
    }
    return _pushState(state, title, url);
  };

  const _setTimeout = window.setTimeout;
  window.setTimeout = function (fn, delay) {
    try {
      if (typeof fn === 'function' && fn.toString().includes('reload')) {
        console.log('[no-autoreload] setTimeout reload blocked');
        return 0;
      }
    } catch (e) {}
    return _setTimeout.apply(this, arguments);
  };
})();`;
document.documentElement.appendChild(script);
script.remove();
