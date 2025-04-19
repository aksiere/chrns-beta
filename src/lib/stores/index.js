import { writable } from 'svelte/store'

export const preferences = writable({})
export const busy = writable(false)
