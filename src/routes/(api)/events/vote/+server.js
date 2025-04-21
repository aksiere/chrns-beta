// src/routes/custom-event/+server.js
import { produce } from 'sveltekit-sse'

/**
 * @param {number} milliseconds
 * @returns
 */
function delay(milliseconds) {
	return new Promise(function run(resolve) {
		setTimeout(resolve, milliseconds)
	})
}

export function POST() {
	return produce(async function start({ emit }) {
		while (true) {
			const current_date = new Date()
			const current_date_adjusted = new Date(current_date.getTime() + (3 * 60 * 60 * 1000) + (current_date.getTimezoneOffset() * 60 * 1000))
			const expected_day = 2

			const days_until_expected_day = (expected_day - current_date_adjusted.getDay() + 7) % 7 + (current_date_adjusted.getDay() === expected_day ? 7 : 0)
			const next_date = new Date(current_date_adjusted)
				next_date.setDate(current_date_adjusted.getDate() + days_until_expected_day)
				next_date.setHours(0, 0, 0, 0)
			
			const time_until = next_date - current_date_adjusted

			let message

			if (current_date_adjusted.getDay() === expected_day) {
				message = JSON.stringify({
					data: {
						foo: 'bar'
					},
					time_remaining: {
						hours: Math.floor((time_until % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
						minutes: Math.floor((time_until % (1000 * 60 * 60)) / (1000 * 60)),
						seconds: Math.floor((time_until % (1000 * 60)) / 1000)
					}
				})
			} else {
				message = JSON.stringify({
					time_until: {
						days: Math.floor(time_until / (1000 * 60 * 60 * 24)),
						hours: Math.floor((time_until % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
						minutes: Math.floor((time_until % (1000 * 60 * 60)) / (1000 * 60)),
						seconds: Math.floor((time_until % (1000 * 60)) / 1000)
					}
				})
			}

			const { error } = emit('message', message)
			if (error) return
			await delay(1000)
        }
    })
}
