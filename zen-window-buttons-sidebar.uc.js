// ==UserScript==
// @name         Window buttons in sidebar (compact + multiple toolbars)
// @description  Moves the macOS traffic lights into the sidebar. URL bar stays in the top toolbar.
// ==/UserScript==

(() => {
  // Works both as an fx-autoconfig script and pasted into the Browser Console.
  const win = window.gZenVerticalTabsManager
    ? window
    : Services.wm.getMostRecentWindow("navigator:browser");

  const start = () => {
    const tabs = win.gZenVerticalTabsManager;
    if (tabs._buttonsInSidebarPatched) return;
    tabs._buttonsInSidebarPatched = true;

    const place = () => {
      const doc = win.document;
      const root = doc.documentElement;
      // Only compact + multiple toolbars. Zen already handles the other layouts.
      if (!win.gZenCompactModeManager.preference) return;
      if (root.hasAttribute("zen-single-toolbar")) return;
      if (root.hasAttribute("customizing")) return;

      const titlebar = doc.getElementById("titlebar");
      const topRow = doc.getElementById("zen-sidebar-top-buttons");
      const buttons = tabs.actualWindowButtons;
      if (!titlebar || !topRow || !buttons) return;

      titlebar.prepend(topRow);
      topRow.prepend(buttons);
    };

    // Zen re-arranges the layout in _updateEvent, so run right after it.
    const original = tabs._updateEvent;
    tabs._updateEvent = function (...args) {
      const result = original.apply(this, args);
      place();
      return result;
    };
    place();
  };

  if (win.gBrowserInit?.delayedStartupFinished) {
    start();
  } else {
    const observer = (subject, topic) => {
      if (subject !== win) return;
      Services.obs.removeObserver(observer, topic);
      start();
    };
    Services.obs.addObserver(observer, "browser-delayed-startup-finished");
  }
})();
