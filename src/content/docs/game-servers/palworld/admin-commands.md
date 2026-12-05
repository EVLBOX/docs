---
title: "Admin and Console Commands"
description: "Manage your Palworld server with commands: kick, ban, broadcast, save and shut down from the Nitro Panel console or in game as an admin."
---

There are three ways to manage players and your server on Palworld:

- **[Players & Map](/docs/game-servers/palworld/manage-players/)** in the Nitro Panel: kick, ban and message players with buttons.
- **[The panel console](#console-commands)**: type commands without joining the game.
- **[In game](#in-game-admin-commands)**: become an admin with your admin password, then type commands in chat. You need this for things like teleporting.

## Console commands

Open the **Console** page in the [Nitro Panel](https://nitro.evlbox.com), type a command in the box under the console output and press **Enter**. Type `help` at any time to see the list.

<img src="/docs/palworld/panel/console-start-stop.png" alt="The console page with the command box" width="1186" height="760" loading="lazy" />

| Command | What it does |
|---|---|
| `help` | Lists the console commands. |
| `players` | Lists who is online, with their level, ping and user ID. |
| `info` | Shows the game version, server name, players online, server FPS, the in-game day and uptime. |
| `settings` | Shows the settings the game is using right now. Handy for checking that a change on the Game Config page took effect. |
| `save` | Saves the world now. |
| `broadcast <message>` | Sends a message to every player in game. Spaces are fine. |
| `kick <user id> [reason]` | Kicks a player. They can rejoin. |
| `ban <user id> [reason]` | Bans a player. |
| `unban <user id>` | Lifts a ban. |
| `shutdown [seconds] [message]` | Warns players, saves and stops the server. With no number it waits 15 seconds. |

Get user IDs from the `players` command. For example:

```
players
kick steam_76561198000000000 Please read the rules
broadcast Restarting in 5 minutes for the update
```

<img src="/docs/palworld/panel/console-broadcast.png" alt="A broadcast sent from the console" width="802" height="684" loading="lazy" />

:::tip
The **Stop** button saves the world and shuts the server down cleanly too, so you don't need to type `save` first.
:::

### Reading the console

Palworld prints very little on its own, so the panel adds its own status lines starting with `[EVLBOX]`. When you start the server, look for:

- `[EVLBOX] Settings applied` once your Game Config settings are written.
- `[EVLBOX] Server is up` once players can join.

<img src="/docs/palworld/panel/console-server-up.png" alt="Console output of a server starting" width="802" height="1024" loading="lazy" />

The console also warns you here if a setting couldn't be used, or if your world is ignoring your settings because of a `WorldOption.sav` file. See [If a setting doesn't take effect](/docs/game-servers/palworld/server-settings/#if-a-setting-doesnt-take-effect).

## In-game admin commands

### Find or set your admin password

You need your server's **Admin Password** to become an admin in game.

- **To set your own**, open **Game Config** in the Nitro Panel, go to the **Server** tab, and fill in **Admin Password**. Then restart the server. See [How to Change Server Settings](/docs/game-servers/palworld/server-settings/).
- **If you left it empty**, your server made a random one for you. Open **Files** in the server menu and open the file `.evlbox-admin-password` in the top folder to see it.

:::caution
Anyone who knows the admin password can make themselves an admin on your server. Keep it to yourself and the people you trust.
:::

### Become an admin

1. Join your server in Palworld.
2. Press **Enter** to open the chat.
3. Type `/AdminPassword yourpassword` and press **Enter**.

If it worked, you'll see a SYSTEM message confirming you are now an admin.

![The SYSTEM message after a successful /AdminPassword](/docs/palworld/successadmin.png)

You need to do this again each time you join the server.

### Commands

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
To find a player's ID, open [Players & Map](/docs/game-servers/palworld/manage-players/) or type `players` in the panel console. Both list everyone online with their user ID. For Steam players, the number after `steam_` is their Steam ID.
:::
