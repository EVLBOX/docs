---
title: "How to Migrate Save Data"
description: "Move a Palworld world from another host, another EVLBOX server, or an archive onto your EVLBOX server."
---

This guide moves a Palworld dedicated server world onto your EVLBOX server, whether it comes from another host, another EVLBOX server, or an archive you made earlier.

:::tip
Rather we did it for you? [Create a ticket](https://evlbox.com/help) and our support team will move your world.
:::

## 1. Get your world

You need the world's `0` folder from `Pal/Saved/SaveGames`, as a `.zip` or `.tar.gz` file.

- **From another EVLBOX server:** archive and download the `0` folder. See [How to Delete and Archive Saved Game Data](/docs/game-servers/palworld/delete-and-archive-saves/#archive-and-download-your-world).
- **From another host:** download `Pal/Saved/SaveGames/0` with their file manager or SFTP, and zip it up.

## 2. Upload it

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and stop your server.
2. Open **Files** in the server menu and go to `Pal/Saved/SaveGames`.
3. If there's already a `0` folder, archive it first if you want to keep it, then delete it. See [How to Delete and Archive Saved Game Data](/docs/game-servers/palworld/delete-and-archive-saves/).
4. Click **Upload** and pick your `.zip` or `.tar.gz` file.

   <img src="/docs/palworld/panel/files-upload.png" alt="The Upload button in Files" width="1170" height="72" loading="lazy" />

5. Open the file's menu and choose **Unarchive**. You should now have a `0` folder.

   <img src="/docs/palworld/panel/files-archive-menu.png" alt="An archive's menu with Unarchive" width="1170" height="443" loading="lazy" />

   :::note
   Check that `Pal/Saved/SaveGames/0` holds a folder with a long name made of letters and numbers. If your archive unpacked as `0/0/...` or as that long-named folder on its own, move things so the long-named folder sits directly inside `0`.
   :::

## 3. Point the server at your world

Palworld picks the world by the name of that long-named folder, so the server needs to know it.

1. Open `0`, then open the long-named folder inside it. Copy its name from the path at the top of the page.

   <img src="/docs/palworld/panel/files-world-folder.png" alt="The world folder's name in the path" width="1170" height="222" loading="lazy" />

2. Go to `Pal/Saved/Config/LinuxServer` and open `GameUserSettings.ini`. On a [Proton server](/docs/game-servers/palworld/install-mods/) the folder is `Pal/Saved/Config/WindowsServer` instead.

   <img src="/docs/palworld/panel/files-config-folder.png" alt="GameUserSettings.ini in the config folder" width="1170" height="987" loading="lazy" />

3. Find the line that starts with `DedicatedServerName=`. Replace everything after the `=` with the name you copied, then click **Save Content**.

   <img src="/docs/palworld/panel/files-gameusersettings.png" alt="DedicatedServerName in GameUserSettings.ini" width="1170" height="710" loading="lazy" />

4. Start your server, then join to check your world is there.

## Moving a single-player or co-op world

A world from single-player or co-op comes with a `WorldOption.sav` file inside the long-named folder. While it's there, Palworld ignores most of your [Game Config](/docs/game-servers/palworld/server-settings/) settings and uses the ones saved with the world. The console warns you when this happens. Delete `WorldOption.sav` if you want your Game Config settings to apply.

:::caution
In a co-op world, the host's character is stored differently from everyone else's, so the host usually can't load their character on a dedicated server. Fixing this needs a community save-editing tool, and those tools often break after a game update.
:::
