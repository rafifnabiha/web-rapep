const resolveBaseUrl = (localizations) => {
	if (localizations && localizations.blocksy_ajax_url) {
		return localizations.blocksy_ajax_url
	}

	if (localizations && localizations.ajax_url) {
		return localizations.ajax_url.replace(/wp-admin\/admin-ajax\.php$/, '')
	}

	return '/'
}

export const buildBlocksyAjaxUrl = (
	action,
	params = {},
	localizations = window.ct_localizations
) => {
	const baseUrl = resolveBaseUrl(localizations)

	const [pathAndQuery, hash = ''] = baseUrl.split('#')
	const [path, existingQuery = ''] = pathAndQuery.split('?')
	const searchParams = new URLSearchParams(existingQuery)

	searchParams.set('blocksy_ajax_action', action)

	Object.entries(params).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			searchParams.set(key, String(value))
		}
	})

	const query = searchParams.toString()

	return `${path}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`
}
