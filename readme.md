# Arc Style Sidebar

Gives [Zen Browser](https://zen-browser.app) the Arc look: a **full-height sidebar** that slides out over the URL bar.

**Made for:** macOS, **Multiple Toolbars** layout, **Single Toolbars** layout, **Compact Mode** with the sidebar hidden.


<img width="770" height="867" alt="file-08a223d7da077130f32d7e2f5fd0908f" src="https://github.com/user-attachments/assets/6e5d3cec-b200-45bb-8915-9fbc5f56dcf6" />
<img width="2832" height="1796" alt="file-1ba09f21a326083537d12ad8cfa197c7" src="https://github.com/user-attachments/assets/4dc93b4e-3d60-4bc3-bf6d-edd8a11537a2" />




## Features

- Full-height sidebar in compact mode
- Sidebar access during fullscreen video, on the left or right side, in either toolbar layout
- Optional script that moves the macOS traffic lights into the sidebar

## Install

1. Set your layout to **Multiple Toolbars** and turn on **Compact Mode** with the sidebar hidden.
2. Open `about:config`, search for `devtools.chrome.enabled` and set it to `true`.
3. Download `install-arc-sidebar-mod.js` and open it in a text editor. Read it first, because anything pasted into the console has full control of your browser.
4. In Zen, press **Cmd+Shift+J** to open the Browser Console.
5. Paste the whole file into the input line at the bottom and press Enter. If pasting is blocked, type `allow pasting` first.
6. When you see `Installed: Arc Style Sidebar`, restart Zen.

## Traffic lights in the sidebar (optional)

The installer does not include this. It is a separate script, `zen-window-buttons-sidebar.uc.js`.

- **Try it:** paste the file into the Browser Console. It lasts until you restart Zen.
- **Keep it:** set up [fx-autoconfig](https://github.com/MrOtherGuy/fx-autoconfig) and put the file in your profile's `chrome/JS` folder.

Read this script before running it too.

## Options

Open **Settings > Zen Mods**, then click the gear icon on this mod.

| Option | What it does | Default |
|---|---|---|
| Full-height sidebar | Sidebar runs from the top of the window to the bottom, over the toolbars | On |
| Sidebar over fullscreen video | Hover the screen edge during fullscreen video to show the sidebar | On |

## Update

Download the newest `install-arc-sidebar-mod.js`, paste it into the console again and restart Zen. Your settings are kept.

## Turn off or remove

Use the switch on the mod in **Settings > Zen Mods**, or click **Remove mod**.

To remove the traffic light script, delete it from `chrome/JS` (if you added it there) and restart Zen.

## Notes

- Without the optional script, the window buttons stay in the top toolbar.
- Full-height sidebar is for the Multiple Toolbars layout. The fullscreen video option works with Single Toolbar too.
- Only tested on macOS.
