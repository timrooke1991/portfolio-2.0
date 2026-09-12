/** World Marathon Majors progress. */

export const majors = [
	{
		id: 'berlin',
		name: 'Berlin',
		status: 'done',
		year: 2019,
		date: '2019-09-29',
		time: '3:08:28',
		pace: '7:10/mi',
		href: 'https://www.strava.com/activities/2748903017'
	},
	{
		id: 'london',
		name: 'London',
		status: 'done',
		year: 2026,
		date: '2026-04-26',
		time: '2:42:57',
		pace: '6:13/mi',
		href: 'https://www.strava.com/activities/18264958842'
	},
	{
		id: 'tokyo',
		name: 'Tokyo',
		status: 'dream',
		year: null,
		href: null
	},
	{
		id: 'boston',
		name: 'Boston',
		status: 'dream',
		year: null,
		href: null
	},
	{
		id: 'chicago',
		name: 'Chicago',
		status: 'next',
		year: 'Oct 2026',
		href: null
	},
	{
		id: 'new-york',
		name: 'New York',
		status: 'dream',
		year: null,
		href: null
	}
];

export const majorsDone = majors.filter((m) => m.status === 'done').length;
export const majorsTotal = majors.length;
