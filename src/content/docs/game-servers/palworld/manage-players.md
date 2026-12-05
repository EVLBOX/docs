---
title: "Manage Players"
description: "See who is on your Palworld server, kick and ban players, message everyone, and see players, guilds and bases on the map, all from the Nitro Panel."
---

The **Players & Map** page in the Nitro Panel shows who is on your Palworld server and lets you kick, ban and message them without joining the game. Open it from the server menu, between **Game Config** and **Files**.

<img src="/docs/palworld/panel/players-online.png" alt="The Players & Map page with one player online" width="1170" height="250" loading="lazy" />

The line under the title shows how many players are online, the server FPS, the in-game day, how many bases there are, how long the server has been up and the game version.

The server needs to be running. If it's stopped, the page says so and asks you to start it.

## See who is online

The **Online** section lists everyone in the game. Each row shows the player's name and level, then their platform, ping and player ID. With [Live Map Data](#turn-on-live-map-data) on, it shows their guild too.

<img src="/docs/palworld/panel/players-row.png" alt="A player row with Kick and Ban" width="1162" height="90" loading="lazy" />

If nobody is playing, you'll see "Nobody is online right now."

## Turn on live map data

Guilds and bases on the map need **Live Map Data**, which is off by default. With it off, Players & Map still lists who is online, counts bases, and shows players on the map.

1. Open **Game Config** and go to **Updates & saves**.
2. Turn on **Live Map Data**.
3. Click **Save and restart** (or **Save changes**, then start the server).

<img src="/docs/palworld/panel/gameconfig-live-map-data.png" alt="Live Map Data and Live Map Data Refresh in Game Config" width="1170" height="254" loading="lazy" />

:::caution
Live Map Data can cost some performance and uses more data on a busy server. If your server starts to lag, turn it off and restart.
:::

Guilds and bases refresh every 20 seconds. To change that, set **Live Map Data Refresh (seconds)** on the same page. Lower is fresher but adds load. Player positions refresh about every 10 seconds either way.

Both settings take effect when the server restarts, including turning it off. Until you restart, Players & Map says so.

<img src="/docs/palworld/panel/players-live-map-data-off.png" alt="Players & Map with the note that guilds and bases are off" width="1186" height="550" loading="lazy" />

Anyone who can use Game Config on your server can turn it on.

## See guilds

The **Guilds** section lists every guild on your server, with the most members online first. Each row shows the guild's name, how many members are online and how many bases it has, then the online members and their levels.

<img src="/docs/palworld/panel/players-guilds.png" alt="The Guilds section with one guild and its online member" width="1170" height="250" loading="lazy" />

Click **Show on map** to see where the guild's bases and online members are.

Every new player starts in their own unnamed guild, so two friends who haven't joined up yet show as two separate guilds. Palworld only reports online members, so offline members aren't listed.

The Guilds section needs [Live Map Data](#turn-on-live-map-data). If it says "Guilds and bases are not available for this server yet", [contact support](https://evlbox.com/help).

## Kick a player

1. Click **Kick** on the player's row.
2. Type a reason if you want one, then click **Kick**.

   <img src="/docs/palworld/panel/players-kick-dialog.png" alt="The kick dialog with a reason filled in" width="624" height="279" loading="lazy" />

The player is removed from the game and can join again straight away.

:::note
The player doesn't see your reason. Palworld only tells them they lost connection to the host. The reason is kept in your server's **Activity** tab and the console, so you and your team know why.
:::

## Ban a player

1. Click **Ban** on the player's row.
2. Type a reason if you want one, then click **Ban**. As with kicks, the reason is for your records and the player doesn't see it.

   <img src="/docs/palworld/panel/players-ban-dialog.png" alt="The ban dialog" width="624" height="298" loading="lazy" />

The player is removed and can't join again. To let them back in, open the **Banned** section and unban them there.

## Message everyone

Click **Message everyone** at the top, type your message and click **Send**. Every player in the game sees it.

<img src="/docs/palworld/panel/players-message-dialog.png" alt="The Message everyone dialog" width="624" height="248" loading="lazy" />

## Save the world

Click **Save world** at the top to save the world right away, for example before you try something risky.

## See players on the map

:::note
The map is in beta.
:::

Open the **Map** section to see where everyone is. Each player is a labelled marker. With [Live Map Data](#turn-on-live-map-data) on, bases show up too once someone has built one.

<img src="/docs/palworld/panel/players-map.png" alt="The map with a player's marker on the Palpagos Islands" width="1170" height="816" loading="lazy" />

- Switch between **Palpagos Islands** and **World Tree** with the buttons above the map. Each shows how many players are there.
- Zoom with the **+** and **-** buttons.
- **Hide the map picture** shows just the markers.
- Click a player to see their level and in-game coordinates. With Live Map Data on, clicking a player or a base (the small diamonds) also shows its guild. That guild's bases are highlighted and everything else fades. A card at the bottom left shows what you selected. Click **×** on the card to clear it.

<img src="/docs/palworld/panel/players-map-zoomed.png" alt="A selected base on the map, with its guild card at the bottom left" width="1170" height="664" loading="lazy" />

Positions update about every 10 seconds.

## Let others use Players & Map

If you've given someone access to your server as a [sub-user](/docs/getting-started/nitro-panel/subusers/), they need the Players permissions on the **Users** tab. You can let them see the players and the ban list, see the map, or manage players (kick, ban, unban, message and save). Anyone who can see the players also sees the guild list, but they need the map permission to see where the bases are.

Every kick, ban, unban, message and save is recorded in your server's **Activity** tab, with who did it and the reason.

:::tip
You can do the same things from the [console](/docs/game-servers/palworld/admin-commands/#console-commands) by typing commands, or in game with [admin commands](/docs/game-servers/palworld/admin-commands/).
:::
