// place files you want to import through the `$lib` alias in this folder.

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
			values: [
				{ value: 'lux', 		label: 'Lux' },
				{ value: 'dune', 		label: 'Dune' },
				{ value: 'nox', 		label: 'Nox' },
				{ value: 'tenebrae', 	label: 'Tenebrae' },
			]
		},
		{
			id: 'accent',
			type: 'select',
			default: 'chronos',
			values: [
				{ value: 'chronos', 	color: 'var(--color-brand-chronos)' },
				{ value: 'pipalet', 	color: 'var(--color-brand-pipalet)' },
				{ value: 'rowtick', 	color: 'var(--color-brand-rowtick)' },
				{ value: 'contrast', 	color: 'var(--color-9)' }
			]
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
			id: 'translate_team_names_to_russian',
			type: 'switch',
			default: false,
		},
		{
			id: 'is_logging_enabled',
			type: 'switch',
			default: true,
		},
		{
			id: 'should_print_logs',
			type: 'switch',
			default: false,
		}
	]
}
