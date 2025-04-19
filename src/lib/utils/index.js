import { getPreferences } from '$lib'

export const generatePreferencesObject = (user, is_default = false) => {
	const preferences = getPreferences(user)

	let object = {}
	let custom = user?.user_metadata.custom

	preferences.forEach(preference => {
		if (preference.notnull) {
			object[preference.id] = is_default ? preference.default : custom?.[preference.id] !== undefined && custom?.[preference.id] !== '' ? custom[preference.id] : preference.default
		} else {
			object[preference.id] = is_default ? preference.default : custom?.[preference.id] !== undefined ? custom[preference.id] : preference.default
		}
	})

	return object
}

export const isEqual = (a, b) => {
	if (a === b)
		return true
	const bothAreObjects = a && b && typeof a === 'object' && typeof b === 'object'
	return Boolean(bothAreObjects && Object.keys(a).length === Object.keys(b).length && Object.entries(a).every(([k, v]) => isEqual(v, b[k])))
}
