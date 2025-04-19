import fr from './src/fr.json'

function m(locales) {
	return (entry, ...args) => {
		const keys = entry.split(':')
		let currentLevel = locales

		for (const key of keys) {
			if (!(key in currentLevel)) return `/${entry.toUpperCase()}/`
			currentLevel = currentLevel[key]
		}

		return typeof currentLevel === 'string'
			? args.reduce((str, arg, i) => str.replaceAll(`%c${i + 1}`, arg), currentLevel)
			: currentLevel
	}
}

export async function getLocales(lang) {
	if (lang === 'fr') return m(fr)

	try {
		return m((await import(`./src/${lang}.json`)).default)
	} catch {
		return m(fr)
	}
}
