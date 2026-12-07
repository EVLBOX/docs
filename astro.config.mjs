// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

// GA4 gtag is injected only when PUBLIC_GA4_ID is set at build time.
const GA4_ID = process.env.PUBLIC_GA4_ID;
const gtagHead = GA4_ID
	? [
			{
				tag: 'script',
				attrs: {
					async: true,
					src: `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`,
				},
			},
			{
				tag: 'script',
				content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', '${GA4_ID}');`,
			},
		]
	: [];

// https://astro.build/config
export default defineConfig({
	site: 'https://evlbox.com',
	base: '/docs/',
	redirects: {
		'/game-servers/palworld/rcon-commands': '/docs/game-servers/palworld/admin-commands/#console-commands',
		'/game-servers/palworld/scheduled-start': '/docs/game-servers/palworld/update-server/#schedule-restarts',
		'/game-servers/palworld/delete-and-archive-saves': '/docs/game-servers/palworld/world-saves/',
		'/game-servers/palworld/restore-saves': '/docs/game-servers/palworld/world-saves/#restore-your-world',
		'/game-servers/palworld/migrate-save-data': '/docs/game-servers/palworld/world-saves/#move-a-world-onto-your-server',
		'/game-servers/palworld/change-server-specs': '/docs/billing/change-server-specs/',
	},
	output: 'static',
	integrations: [
		starlight({
			title: 'EVLBOX Docs',
			logo: {
				src: './src/assets/evlbox-logo.svg',
				replacesTitle: true,
			},
			defaultLocale: 'en',
			disable404Route: false,
			components: {
				ThemeSelect: './src/components/EmptyThemeSelect.astro',
				ThemeProvider: './src/components/DarkThemeProvider.astro',
				SocialIcons: './src/components/HeaderLinks.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/evlbox/docs' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.com/invite/rWF4hJhbaM' },
				{ icon: 'blueSky', label: 'Bluesky', href: 'https://bsky.app/profile/evlbox.com' },
			],
			editLink: {
				baseUrl: 'https://github.com/evlbox/docs/edit/main/',
			},
			customCss: [
				'@fontsource/poppins/400.css',
				'@fontsource/poppins/500.css',
				'@fontsource/poppins/600.css',
				'@fontsource/poppins/700.css',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/custom.css',
			],
			favicon: '/favicon.ico',
			head: [
				...gtagHead,
				{
					tag: 'meta',
					attrs: {
						property: 'og:site_name',
						content: 'EVLBOX Docs',
					},
				},
{
					tag: 'meta',
					attrs: {
						property: 'og:image',
						content: 'https://evlbox.com/docs/twitter-card.png',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:card',
						content: 'summary_large_image',
					},
				},
{
					tag: 'meta',
					attrs: {
						name: 'twitter:image',
						content: 'https://evlbox.com/docs/twitter-card.png',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'icon',
						type: 'image/png',
						sizes: '32x32',
						href: '/docs/favicon-32x32.png',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'icon',
						type: 'image/png',
						sizes: '16x16',
						href: '/docs/favicon-16x16.png',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'apple-touch-icon',
						sizes: '180x180',
						href: '/docs/apple-touch-icon.png',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'mask-icon',
						href: '/docs/safari-pinned-tab.svg',
						color: '#00d4ff',
					},
				},
			],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Overview', slug: 'getting-started' },
						{
							label: 'Nitro Panel',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'getting-started/nitro-panel' },
								{ label: 'Adding Ports', slug: 'getting-started/nitro-panel/port-configuration' },
								{ label: 'Creating Backups', slug: 'getting-started/nitro-panel/creating-backups' },
								{ label: 'GameSwap', slug: 'getting-started/nitro-panel/gameswap' },
								{ label: 'Server Settings', slug: 'getting-started/nitro-panel/server-settings' },
								{ label: 'Setup a Subdomain', slug: 'getting-started/nitro-panel/using-subdomains' },
								{ label: 'Share Access (Subusers)', slug: 'getting-started/nitro-panel/subusers' },
							],
						},
						{ label: 'Server Infrastructure', slug: 'getting-started/server-infrastructure' },
					],
				},
				{
					label: 'Game Servers',
					items: [
						{ label: 'All Games', slug: 'game-servers' },
						// Keep the games in alphabetical order.
						{
							label: '7 Days to Die',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/7-days-to-die' },
								{ label: 'How to Connect', slug: 'game-servers/7-days-to-die/how-to-connect' },
								{ label: 'Install Mods', slug: 'game-servers/7-days-to-die/install-mods' },
								{ label: 'Server Settings', slug: 'game-servers/7-days-to-die/server-settings' },
							],
						},
						{
							label: 'Enshrouded',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/enshrouded' },
								{ label: 'How to Connect', slug: 'game-servers/enshrouded/how-to-connect' },
								{ label: 'Server Settings', slug: 'game-servers/enshrouded/server-settings' },
								{ label: 'Admin, Friend and Guest Roles', slug: 'game-servers/enshrouded/server-roles' },
								{ label: 'Quest Progression', slug: 'game-servers/enshrouded/quest-progression' },
							],
						},
						{
							label: 'Factorio',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/factorio' },
								{ label: 'Connect to Server', slug: 'game-servers/factorio/connect-to-server' },
								{ label: 'Admin Access', slug: 'game-servers/factorio/admin' },
								{ label: 'Install Mods', slug: 'game-servers/factorio/install-mods' },
								{ label: 'Upload Save', slug: 'game-servers/factorio/upload-save' },
							],
						},
						{
							label: 'Foundry',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/foundry' },
								{ label: 'How to Connect', slug: 'game-servers/foundry/how-to-connect-to-foundry' },
								{ label: 'Add Mods', slug: 'game-servers/foundry/how-to-add-mods' },
								{ label: 'Mod Syncing Collections', slug: 'game-servers/foundry/create-collection-for-mod-syncing' },
								{ label: 'Manage Backups', slug: 'game-servers/foundry/manage-automated-backups' },
								{ label: 'Transfer Singleplayer Save', slug: 'game-servers/foundry/transfer-singleplayer-save' },
							],
						},
						{
							label: 'Hytale',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/hytale' },
								{ label: 'Download & Install', slug: 'game-servers/hytale/download-install-hytale-server' },
							],
						},
						{
							label: 'Minecraft',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/minecraft' },
								{ label: 'How to Connect', slug: 'game-servers/minecraft/how-to-connect' },
								{ label: 'Install Modpacks', slug: 'game-servers/minecraft/modpacks' },
								{ label: 'Change Server Version', slug: 'game-servers/minecraft/change-server-version' },
								{ label: 'Optimize Performance', slug: 'game-servers/minecraft/optimize-your-minecraft-server-maximum-performance' },
							],
						},
						{
							label: 'Palworld',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/palworld' },
								{ label: 'Connect to Server', slug: 'game-servers/palworld/connect-to-server' },
								{ label: 'Server Name & Password', slug: 'game-servers/palworld/server-name-and-password' },
								{ label: 'Server Settings', slug: 'game-servers/palworld/server-settings' },
								{ label: 'Settings Reference', slug: 'game-servers/palworld/settings-reference' },
								{ label: 'Manage Players', slug: 'game-servers/palworld/manage-players' },
								{ label: 'Admin & Console Commands', slug: 'game-servers/palworld/admin-commands' },
								{ label: 'Install Mods', slug: 'game-servers/palworld/install-mods' },
								{ label: 'World Saves', slug: 'game-servers/palworld/world-saves' },
								{ label: 'Updates & Restarts', slug: 'game-servers/palworld/update-server' },
								{ label: 'Xbox Server', slug: 'game-servers/palworld/xbox-server' },
							],
						},
						{
							label: 'Project Zomboid',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/project-zomboid' },
								{ label: 'How to Connect', slug: 'game-servers/project-zomboid/how-to-connect' },
								{ label: 'Build 41 vs Build 42', slug: 'game-servers/project-zomboid/build-41-vs-build-42' },
								{ label: 'Set Server Password', slug: 'game-servers/project-zomboid/set-server-password' },
								{ label: 'Admin Permissions', slug: 'game-servers/project-zomboid/admin-permissions' },
								{ label: 'Admin Panel', slug: 'game-servers/project-zomboid/admin-panel' },
								{ label: 'Install Mods', slug: 'game-servers/project-zomboid/mod-installation' },
								{ label: 'Troubleshooting Mods', slug: 'game-servers/project-zomboid/troubleshooting-mods' },
								{ label: 'Upload Singleplayer World', slug: 'game-servers/project-zomboid/singleplayer-copy' },
							],
						},
						{
							label: 'Satisfactory',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/satisfactory' },
								{ label: 'First Time Setup', slug: 'game-servers/satisfactory/first-time-setup' },
								{ label: 'How to Join', slug: 'game-servers/satisfactory/how-to-join' },
								{ label: 'Manage Saves', slug: 'game-servers/satisfactory/manage-saves' },
								{ label: 'Mod Setup', slug: 'game-servers/satisfactory/modsetup' },
								{ label: '1.2 and Crossplay', slug: 'game-servers/satisfactory/satisfactory-1' },
								{ label: 'Switch to Experimental', slug: 'game-servers/satisfactory/switch-to-experimental' },
								{ label: 'Unclaim Server', slug: 'game-servers/satisfactory/unclaim-server' },
								{ label: 'Upload Singleplayer Save', slug: 'game-servers/satisfactory/upload-singleplayer-save' },
							],
						},
						{
							label: 'Sons of the Forest',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/sons-of-the-forest' },
								{ label: 'Connect to Server', slug: 'game-servers/sons-of-the-forest/connect-to-server' },
								{ label: 'Manage Admins', slug: 'game-servers/sons-of-the-forest/manage-admins' },
								{ label: 'Upload Saves', slug: 'game-servers/sons-of-the-forest/upload-saves' },
							],
						},
						{
							label: 'StarRupture',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/starrupture' },
								{ label: 'How to Connect', slug: 'game-servers/starrupture/how-to-connect' },
								{ label: 'Manage Server', slug: 'game-servers/starrupture/manage-server' },
								{ label: 'Install Mods', slug: 'game-servers/starrupture/install-mods' },
								{ label: 'Server Settings', slug: 'game-servers/starrupture/server-settings' },
							],
						},
						{
							label: 'Terraria',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/terraria' },
								{ label: 'Connect to Server', slug: 'game-servers/terraria/connect-to-server' },
								{ label: 'Vanilla, TShock or tModLoader', slug: 'game-servers/terraria/switch-server-type' },
								{ label: 'Server Settings', slug: 'game-servers/terraria/server-settings' },
								{ label: 'Settings Reference', slug: 'game-servers/terraria/settings-reference' },
								{ label: 'Players & World Map', slug: 'game-servers/terraria/manage-players' },
								{ label: 'Console Commands', slug: 'game-servers/terraria/admin-commands' },
								{ label: 'Install Mods (tModLoader)', slug: 'game-servers/terraria/install-mods' },
								{ label: 'Set Up TShock', slug: 'game-servers/terraria/tshock-setup' },
								{ label: 'Upload Singleplayer World', slug: 'game-servers/terraria/upload-singleplayer-world' },
								{ label: 'Worlds & Backups', slug: 'game-servers/terraria/world-saves' },
								{ label: 'Update Server', slug: 'game-servers/terraria/update-server' },
							],
						},
						{
							label: 'Tower Unite',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/towerunite' },
								{ label: 'Setup Condo Server', slug: 'game-servers/towerunite/how-to-setup-condo' },
								{ label: 'Condo Maps & Save Files', slug: 'game-servers/towerunite/condo-maps' },
								{ label: 'Known Issues', slug: 'game-servers/towerunite/known-issues' },
							],
						},
						{
							label: 'Valheim',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/valheim' },
								{ label: 'How to Connect', slug: 'game-servers/valheim/how-to-connect' },
								{ label: 'Server Settings', slug: 'game-servers/valheim/server-settings' },
								{ label: 'Move a Singleplayer World', slug: 'game-servers/valheim/import-singleplayer-world' },
								{ label: 'Switch to BepInEx', slug: 'game-servers/valheim/switch-to-bepinex' },
							],
						},
						{
							label: 'Vintage Story',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/vintage-story' },
								{ label: 'Getting Started', slug: 'game-servers/vintage-story/getting-started' },
								{ label: 'Server Configuration', slug: 'game-servers/vintage-story/server-configuration' },
								{ label: 'Mods', slug: 'game-servers/vintage-story/mods' },
								{ label: 'World Management', slug: 'game-servers/vintage-story/world-management' },
								{ label: 'Maintenance', slug: 'game-servers/vintage-story/maintenance' },
							],
						},
						{
							label: 'Windrose',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'game-servers/windrose' },
								{ label: 'First Time Setup', slug: 'game-servers/windrose/first-time-setup' },
								{ label: 'Server Settings', slug: 'game-servers/windrose/server-settings' },
								{ label: 'World & Save Management', slug: 'game-servers/windrose/world-save-management' },
							],
						},
						// Schedule I docs are draft: true. They were written for a launch that never happened.
						// If it ever launches, remove draft from those pages and add a sidebar group here.
					],
				},
				{
					label: 'VPS Hosting',
					items: [
						{ label: 'Overview', slug: 'vps' },
						{ label: 'Reinstall OS', slug: 'vps/os-reinstall' },
						{ label: 'Reset Root Password', slug: 'vps/root-password-reset' },
						{ label: 'SSH Keys', slug: 'vps/ssh-keys' },
						{ label: 'Snapshot Backups', slug: 'vps/snapshot-backups' },
						{ label: 'MFA Setup', slug: 'vps/mfa-setup' },
					],
				},
				{
					label: 'Billing & Account',
					items: [
						{ label: 'Overview', slug: 'billing' },
						{ label: 'Server Hibernation', slug: 'billing/hibernation' },
						{ label: 'Change RAM & CPU', slug: 'billing/change-server-specs' },
					],
				},
			],
		}),
		sitemap(),
	],
});
