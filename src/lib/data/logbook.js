/**
 * Pool of linkable runs for the footer logbook: every recorded race
 * across the years, plus the latest activity. All entries carry a
 * Strava URL, so every pull from the logbook has a receipt.
 */

import strava from '$lib/data/strava-stats.json';

function buildPool() {
	const pool = [];

	for (const year of Object.values(strava.years ?? {})) {
		for (const race of year.lastThreeRaces ?? []) {
			if (!race?.url) continue;
			pool.push({
				kind: 'race',
				name: race.name,
				date: race.date,
				distanceKm: race.distanceKm,
				timeSec: race.elapsedTimeSec ?? race.movingTimeSec,
				url: race.url
			});
		}
	}

	const last = strava.lastActivity;
	if (last?.url) {
		pool.push({
			kind: 'run',
			name: last.name,
			date: last.startDate?.slice(0, 10),
			distanceKm: last.distanceKm,
			timeSec: last.movingTimeSec,
			url: last.url
		});
	}

	return pool;
}

export const logbookPool = buildPool();

export function randomLogbookEntry() {
	if (!logbookPool.length) return null;
	return logbookPool[Math.floor(Math.random() * logbookPool.length)];
}
