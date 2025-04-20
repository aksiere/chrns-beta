// place files you want to import through the `$lib` alias in this folder.

import { themes, brands } from './themes'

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
			default: true,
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
