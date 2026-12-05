---
title: "Updates and Scheduled Restarts"
description: "How Palworld server updates work at EVLBOX, the copy of your world taken before each update, and how to schedule automatic restarts."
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

These copies are in the `evlbox-backups` folder in **Files**. The three newest are kept. If an update damages your world, you can [restore one of them](/docs/game-servers/palworld/world-saves/#restore-the-copy-taken-before-an-update).

:::note
Mods on a [Proton server](/docs/game-servers/palworld/install-mods/) often stop working after a game update until their authors release a fix. If your server won't start after an update, see the troubleshooting section of that page.
:::

## Schedule restarts

A scheduled restart keeps your server fresh and picks up game updates without you having to remember.

### Create a schedule

1. Open **Schedules** in the server menu.
2. Click **Create schedule** and fill it in:
   - **Schedule name**: anything that helps you recognise it, such as `Restart every 8 hours`.
   - **Minute** and **Hour**: when it runs. See the examples below.
   - Leave **Day of month**, **Month** and **Day of week** as `*` to run every day.
   - Leave **Only when server is online** on. Otherwise a restart task starts the server when you've stopped it on purpose.
3. Click **Create schedule**.

   <img src="/docs/palworld/panel/schedules-create.png" alt="Creating a schedule that runs every 8 hours" width="768" height="750" loading="lazy" />

The **Minute** and **Hour** fields use a 24-hour clock in your panel's time zone.

| To run | Minute | Hour |
|---|---|---|
| Every 8 hours, on the hour | `0` | `*/8` |
| Every 12 hours | `0` | `*/12` |
| Every day at 8:15 am | `15` | `8` |
| Every day at 8:15 pm | `15` | `20` |

<img src="/docs/palworld/panel/schedules-create-daily.png" alt="Creating a schedule that runs every day at 8:15" width="768" height="750" loading="lazy" />

### Add the restart task

A schedule does nothing until you give it a task.

1. Click your new schedule to open it, then click **New Task**.
2. Set **Action** to **Send power action** and **Payload** to **Restart the server**.
3. Click **Create Task**.

   <img src="/docs/palworld/panel/schedules-task.png" alt="A task that restarts the server" width="768" height="536" loading="lazy" />

The schedule now shows its task and when it will run next. Use **Run Now** to test it, or edit or delete the schedule at any time.

<img src="/docs/palworld/panel/schedules-detail.png" alt="A schedule with its restart task and next run time" width="1186" height="417" loading="lazy" />

:::tip
Players get kicked when the server restarts. Pick a time when nobody is usually on, or send a warning first by adding a **Send command** task before the restart, such as `broadcast Restarting in 5 minutes`, and give the restart task a **Time offset (in seconds)** of 300. See [Console commands](/docs/game-servers/palworld/admin-commands/#console-commands).
:::

### Start the server if it's stopped

To have the server start again after a crash, make a second schedule with a **Start the server** power action, and turn off **Only when server is online** so it runs while the server is stopped. Bear in mind this also starts the server if you stopped it yourself.
