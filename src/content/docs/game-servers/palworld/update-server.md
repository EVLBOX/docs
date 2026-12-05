---
title: "How to Update Your Server"
description: "How Palworld server updates work at EVLBOX, how to turn automatic updates on or off, and the copy of your world taken before each update."
---

Your Palworld server checks for a game update every time it starts. When Pocketpair releases a new version, **restart your server** and it updates itself.

Players can't join a server that is on an older version than their game, so restart your server soon after an update comes out. If players get a version mismatch error, a restart is almost always the fix.

## Turn automatic updates on or off

Automatic updates are on by default, and we recommend leaving them on.

1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open **Game Config**.
2. Open the **Updates & saves** tab.
3. Turn **Auto Update** on or off.

   <img src="/docs/palworld/panel/gameconfig-updates.png" alt="The Updates & saves tab in Game Config" width="1166" height="542" loading="lazy" />

4. Save, then restart the server.

See [How to Change Server Settings](/docs/game-servers/palworld/server-settings/) for more on using Game Config.

## A copy of your world is kept before every update

When a restart brings in a new game version, your server saves a copy of your world **before** the new version opens it. The console tells you when this happens:

```
[EVLBOX] Palworld was updated (build 1234567 to 1234890). A copy of your world from before the update is in evlbox-backups/...
```

These copies are in the `evlbox-backups` folder in **Files**. The three newest are kept. If an update damages your world, you can restore one of them. See [How to Restore Saves](/docs/game-servers/palworld/restore-saves/).

## Restart on a schedule

To pick up updates without remembering to restart, set up a daily restart. See [Scheduled Restarts](/docs/game-servers/palworld/scheduled-start/).

:::note
Mods on a [Proton server](/docs/game-servers/palworld/install-mods/) often stop working after a game update until their authors release a fix. If your server won't start after an update, see the troubleshooting section of that page.
:::
