---
title: "Admin Commands"
description: "How to become an admin on your Palworld server and the in-game admin commands you can use."
---

Admin commands let you kick and ban players, teleport, broadcast messages and shut the server down from inside the game. You can also run most of them from the panel console without joining the game. See [Console Commands](/docs/game-servers/palworld/rcon-commands/), or use the [Players & Map page](/docs/game-servers/palworld/manage-players/) to kick, ban and message players with a click.

## Find or set your admin password

You need your server's **Admin Password** to become an admin in game.

- **To set your own**, open **Game Config** in the Nitro Panel, go to the **Server** tab, and fill in **Admin Password**. Then restart the server. See [How to Change Server Settings](/docs/game-servers/palworld/server-settings/).
- **If you left it empty**, your server made a random one for you. Open **Files** in the server menu and open the file `.evlbox-admin-password` in the top folder to see it.

:::caution
Anyone who knows the admin password can make themselves an admin on your server. Keep it to yourself and the people you trust.
:::

## Become an admin in game

1. Join your server in Palworld.
2. Press **Enter** to open the chat.
3. Type `/AdminPassword yourpassword` and press **Enter**.

If it worked, you'll see a SYSTEM message confirming you are now an admin.

![The SYSTEM message after a successful /AdminPassword](/docs/palworld/successadmin.png)

You need to do this again each time you join the server.

## Admin commands

Type these in the in-game chat after you've become an admin.

| Command | What it does |
|---|---|
| `/Shutdown {Seconds} {MessageText}` | Shuts the server down after the given number of seconds, and shows your message to players. |
| `/DoExit` | Stops the server immediately. Use `/Shutdown` instead when you can, so the world is saved properly. |
| `/Broadcast {MessageText}` | Sends a message to every player on the server. |
| `/KickPlayer {SteamID}` | Kicks a player from the server. They can rejoin. |
| `/BanPlayer {SteamID}` | Bans a player. They can't rejoin until they are unbanned. |
| `/UnBanPlayer {SteamID}` | Lifts a ban. |
| `/TeleportToPlayer {SteamID}` | Teleports you to a player. |
| `/TeleportToMe {SteamID}` | Teleports a player to you. |
| `/ShowPlayers` | Lists the players who are online. |
| `/Info` | Shows server information, such as the game version. |
| `/Save` | Saves the world. |
| `/ToggleSpectate` | Switches you in and out of spectator mode. |

:::tip
To find a player's ID, open the [Players & Map page](/docs/game-servers/palworld/manage-players/) or type `players` in the panel console. Both list everyone online with their user ID. For Steam players, the number after `steam_` is their Steam ID.
:::
