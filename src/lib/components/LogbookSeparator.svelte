<script>
	import { page } from '$app/stores';
	import { randomLogbookEntry } from '$lib/data/logbook.js';
	import { formatMiles, formatRaceClock, formatMovingTime } from '$lib/data/strava.js';

	let entry = $state(null);

	// Re-roll on every navigation (runs client-side only, so the
	// prerendered HTML never bakes in a single run).
	$effect(() => {
		$page.url.pathname;
		entry = randomLogbookEntry();
	});

	const clock = $derived(
		entry
			? entry.kind === 'race'
				? formatRaceClock(entry.timeSec)
				: formatMovingTime(entry.timeSec)
			: ''
	);

	function formatDate(iso) {
		if (!iso) return '';
		return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', {
			month: 'short',
			year: 'numeric'
		});
	}
</script>

<div class="logbook" class:visible={entry}>
	<div class="inner">
		<p class="eyebrow">From the logbook</p>
		{#if entry}
			<a class="entry" href={entry.url} target="_blank" rel="noopener noreferrer">
				<span class="name">{entry.name}</span>
				{#if clock}
					<span class="sep">·</span>
					<span class="stat">{clock}</span>
				{/if}
				<span class="sep">·</span>
				<span class="stat">{formatMiles(entry.distanceKm)}</span>
				<span class="sep">·</span>
				<span class="stat">{formatDate(entry.date)}</span>
				<span class="hint">→ Strava</span>
			</a>
		{/if}
	</div>
</div>

<style lang="scss">
	.logbook {
		width: 100%;
		margin-top: var(--wholeNote);
		/* Match the footer's horizontal padding so the rule lines up */
		padding: 0 var(--halfNote);
		opacity: 0;
		transition: opacity 0.6s ease;

		&.visible {
			opacity: 1;
		}
	}

	.inner {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.35rem 1.25rem;
		min-height: 1.6rem;
		padding-bottom: 0.6rem;
		border-bottom: 1px solid rgba(229, 229, 229, 0.25);
	}

	.eyebrow {
		margin: 0;
		font-family: var(--headingFont);
		font-size: 0.75rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--lightGray);
	}

	.entry {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0 0.4rem;
		min-width: 0;
		font-family: var(--codeFont);
		font-size: 0.75rem;
		color: var(--lightGray);
		text-decoration: none;

		&:hover {
			.name,
			.hint {
				color: var(--yellow);
			}
		}
	}

	.name {
		color: var(--offWhite);
		transition: color 0.2s ease;
	}

	.sep {
		color: var(--lightGray);
		opacity: 0.6;
	}

	.stat {
		white-space: nowrap;
	}

	.hint {
		margin-left: 0.5rem;
		font-size: 0.65rem;
		color: var(--lightGray);
		transition: color 0.2s ease;
	}
</style>
