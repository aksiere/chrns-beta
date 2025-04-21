// place files you want to import through the `$lib` alias in this folder.

export const themes = {
    lux: {
        id: 'lux',
		label: 'Lux',
        background: '#FFFFFF',
        colors: {
            0: '#FFFFFF',
            1: '#F0F0F0',
            2: '#E0E0E0',
            9: '#000000'
        }
    },
    nox: {
        id: 'nox',
		label: 'Nox',
        background: '#121214',
        colors: {
            0: '#121214',
            1: '#202024',
            2: '#323237',
            9: '#FFFFFF'
        }
    },
    tenebrae: {
        id: 'tenebrae',
		label: 'Tenebrae',
        background: '#000000',
        colors: {
            0: '#000000',
            1: '#161616',
            2: '#2A2A2A',
            9: '#FFFFFF'
        }
    }
}

export const brands = {
    chronos: '#6374ce',
    pipalet: '#96f605',
    rowtick: '#ff5e46',
	contrast: 'var(--color-9)'
}

export const getPreferences = (user) => {
	return [
		{
			id: 'username',
			type: 'input',
			default: user?.user_metadata.custom_claims.global_name,
			notnull: true,
		},
		{
			id: 'bio',
			type: 'textarea',
			default: '',
		},
		{
			id: 'theme',
			type: 'select',
			default: 'nox',
			values: Object.values(themes).map((theme) => ({
				value: theme.id,
				label: theme.label,
			})),
		},
		{
			id: 'accent',
			type: 'select',
			default: 'chronos',
			values: Object.entries(brands).map(([k, v]) => ({
				value: k,
				color: v,
			})),
		},
		{
			id: 'language',
			type: 'select',
			default: 'fr',
			values: [
				{ value: 'fr', label: 'Français' },
				{ value: 'en', label: 'English' },
				{ value: 'ru', label: 'Русский' }
			]
		},
		{
			id: 'sync_between_clients',
			type: 'switch',
			default: false,
			disabled: true,
		},
		{
			id: 'translate_team_names_to_russian',
			type: 'switch',
			default: false,
		}
	]
}
