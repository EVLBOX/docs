---
title: "How to Delete and Archive Saved Game Data"
description: "Start a fresh Palworld world on your server, or archive and download your current world to keep it."
---

Your Palworld world lives in the `0` folder in `Pal/Saved/SaveGames`. Delete it to start a fresh world, or archive it to keep a copy you can download or bring back later.

<img src="/docs/palworld/panel/files-savegames-0.png" alt="The 0 folder in Pal/Saved/SaveGames" width="1170" height="132" loading="lazy" />

## Archive and download your world

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server, so the world isn't being written while you copy it.
2. Open **Files** in the server menu and go to `Pal/Saved/SaveGames`.
3. Tick the box next to the `0` folder. **Move**, **Archive** and **Delete** appear at the bottom of the window. Click **Archive**.

   <img src="/docs/palworld/panel/files-select-actions.png" alt="The 0 folder selected, with Archive, Move and Delete" width="1186" height="346" loading="lazy" />

4. A file named `archive-` followed by the date appears next to the `0` folder. To save it to your computer, open its menu and choose **Download**.

   <img src="/docs/palworld/panel/files-archive-menu.png" alt="The archive's menu with Download" width="1170" height="443" loading="lazy" />

You can leave the archive on the server too. To bring that world back later, see [How to Migrate Save Data](/docs/game-servers/palworld/migrate-save-data/).

## Delete your world and start fresh

:::danger
Deleting the `0` folder can't be undone. Archive it first (above) if there's any chance you'll want it back.
:::

1. Stop your server.
2. In **Files**, go to `Pal/Saved/SaveGames`.
3. Tick the box next to the `0` folder and click **Delete**, then confirm.
4. Start your server. Palworld creates a brand new world, and players make new characters when they join.

Your [Game Config](/docs/game-servers/palworld/server-settings/) settings aren't affected, so the new world uses the same settings.

:::tip
Want to keep your whole server as it is, not just the world, while you start over or try another game? Freeze it with [GameSwap](/docs/getting-started/nitro-panel/gameswap/) instead.
:::
