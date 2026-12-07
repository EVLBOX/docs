/**
 * Single source of truth for plan facts quoted in the docs.
 *
 * Rules — these are house conventions, not preferences:
 *   - `price` is the DALLAS base price, always quoted as a "from" price.
 *     Los Angeles and New York carry a surcharge; never quote a
 *     location-specific total in the docs.
 *   - Never publish upgrade prices. Upgrade pricing lives at checkout.
 *     Describing capability ("add RAM without a restart", "scale to 16 GB")
 *     is correct and encouraged; quoting what it costs is not.
 *
 * Anything rendered by HostingCTA reads from here, so a price can only ever
 * be wrong in one place.
 */
/** Company-wide, not per-game. */
export const REFUND_DAYS = 7;

export const plans = {
	'project-zomboid': {
		name: 'Project Zomboid',
		price: 8.99,
		ram: 3,
		vcpu: 2,
		disk: 25,
		maxRam: 16,
		// Project Zomboid has no hard player cap — RAM is the constraint.
		// Games that do cap (Palworld at 32, say) should carry the number.
		slots: 'unlimited',
		url: 'https://evlbox.com/games/project-zomboid',
	},
	enshrouded: {
		name: 'Enshrouded',
		price: 15.99,
		ram: 6,
		vcpu: 2,
		disk: 25,
		maxRam: 16,
		// Keen caps a dedicated server at 16 players. We add no cap on top of
		// that, so this is the game's number, not a billing tier.
		slots: 16,
		url: 'https://evlbox.com/games/enshrouded',
	},
	valheim: {
		name: 'Valheim',
		price: 16.0,
		ram: 6,
		vcpu: 2,
		disk: 20,
		maxRam: 16,
		// Valheim itself caps a dedicated server at 10 players. We add no cap
		// on top of that, so this is the game's number, not a billing tier.
		slots: 10,
		url: 'https://evlbox.com/games/valheim',
	},
	satisfactory: {
		name: 'Satisfactory',
		price: 16.0,
		// Optional: the per-month price when paid annually ($120/yr here).
		// When set, HostingCTA leads with this as an "as low as" price.
		annualPrice: 10.0,
		ram: 10,
		vcpu: 2,
		disk: 40,
		maxRam: 16,
		// We add no slot limit. The game defaults to 4 players, and going
		// higher is unsupported by the game, not a billing tier.
		slots: 'unlimited',
		url: 'https://evlbox.com/games/satisfactory',
	},
	terraria: {
		name: 'Terraria',
		price: 6.0,
		// $45/yr.
		annualPrice: 3.75,
		ram: 2,
		vcpu: 2,
		disk: 10,
		maxRam: 8,
		// Plans are sold by memory. The player limit is a setting, up to the
		// game's own maximum of 255.
		slots: 'unlimited',
		url: 'https://evlbox.com/games/terraria',
	},
};

/** Formats a price as a "from" price — `8.99` becomes `$8.99/mo`. */
export function formatPrice(price) {
	return `$${price.toFixed(2)}/mo`;
}
