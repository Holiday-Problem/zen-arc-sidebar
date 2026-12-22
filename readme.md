# Arc Style Sidebar

Gives Zen the Arc browser look: a **full-height sidebar** that slides out over the URL bar and bookmarks bar.

**Made for:** macOS, **Multiple Toolbars** layout, **Compact Mode** with the sidebar hidden.

<!-- Add screenshots here: ![Sidebar open](https://raw.githubusercontent.com/YOUR-USERNAME/YOUR-REPO/main/images/sidebar.png) -->

## Options

Open them from **Settings > Zen Mods**, then click the gear icon on this mod.

| Option | What it does | Default |
|---|---|---|
| Full-height sidebar | Sidebar runs from the top of the window to the bottom, over the toolbars | On |
| Sidebar over fullscreen video | Hover the screen edge during fullscreen video to show the sidebar | On |
| Bookmarks position | Left, Center or Right | Left |

## Install

1. Set your layout to **Multiple Toolbars** and turn on **Compact Mode** with the sidebar hidden.
2. Open `about:config`, search for `devtools.chrome.enabled` and set it to `true`.
3. Download `install-arc-sidebar-mod.js` from this repository and open it in a text editor. Read it first, because anything pasted into the console has full control of your browser.
4. In Zen, press **Cmd+Shift+J** to open the Browser Console.
5. Paste the whole file into the input line at the bottom and press Enter. If pasting is blocked, type `allow pasting` first.
6. When you see `Installed: Arc Style Sidebar`, restart Zen.
7. Go to **Settings > Zen Mods** to change the options.

## Update

Download the newest `install-arc-sidebar-mod.js`, paste it into the console again and restart Zen. Your settings are kept.

## Turn off or remove

Use the switch on the mod in **Settings > Zen Mods**, or click **Remove mod**.

## Notes

- Fullscreen video also works with the sidebar on the right.
- This mod only changes styling. Zen decides where the window buttons go, so in this layout they stay in the top toolbar.
- Not meant for the Single Toolbar layout.
- Only tested on macOS.
