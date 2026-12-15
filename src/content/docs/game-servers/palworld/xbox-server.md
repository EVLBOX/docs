---
title: "Console Crossplay: Xbox and PS5"
description: "Enable crossplay so Xbox and PS5 players can join your Palworld server"
---

Palworld dedicated servers support full crossplay between Steam, Epic, Xbox, PS5 and Mac. Console players cannot type in an IP address — they can only join servers listed in the in-game **Community Servers** browser, so your server must be set as a community server for them to connect.

:::caution
Characters are tied to the platform account they were created on. If a player switches platforms, they will start a new character. Buildings created on the server will still exist but may not be accessible due to being in a different Guild.
:::

## Update the Server Settings
1. Log in to the [Nitro Panel](https://nitro.evlbox.com) and open **Game Config** for your Palworld server.
2. On the **Server** tab, set:

| Setting | Value |
|---------|-------|
| Community Server (Public Lobby) | On |
| Crossplay Platforms | Everyone |

<img src="/docs/palworld/panel/gameconfig-crossplay.png" alt="Community Server and Crossplay Platforms in Game Config" width="1166" height="270" loading="lazy" />

:::tip
Crossplay Platforms allows everyone by default. To restrict it, pick another option, such as **Xbox and PS5** for a console-only server.
:::
3. Click **Save and restart** (or **Save changes** if the server is stopped, then start it). Wait for `[EVLBOX] Server is up` in the console.
4. Console players can now find the server under **Join Multiplayer Game → Community Servers** in Palworld. Use the search box to find your server name.

:::caution
Your server is now listed publicly. Set a **Server Password** on the same tab if you don't want strangers joining.
:::

PC players can still join by address. See [How to connect to your server](/docs/game-servers/palworld/connect-to-server/).
