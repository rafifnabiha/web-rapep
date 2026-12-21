import { buildBlocksyAjaxUrl } from './blocksy-ajax-url'

describe('buildBlocksyAjaxUrl', () => {
	test('uses blocksy_ajax_url with blocksy_ajax_action', () => {
		expect(
			buildBlocksyAjaxUrl(
				'get_popup_content',
				{},
				{
					blocksy_ajax_url: 'https://example.com/',
					ajax_url: 'https://example.com/wp-admin/admin-ajax.php'
				}
			)
		).toBe('https://example.com/?blocksy_ajax_action=get_popup_content')
	})

	test('preserves existing query parameters such as multilingual lang', () => {
		expect(
			buildBlocksyAjaxUrl(
				'get_woo_size_guide',
				{
					table_id: '12',
					product_id: '34',
					lang: 'fr'
				},
				{
					blocksy_ajax_url: 'https://example.com/?lang=fr',
					ajax_url: 'https://example.com/wp-admin/admin-ajax.php'
				}
			)
		).toBe(
			'https://example.com/?lang=fr&blocksy_ajax_action=get_woo_size_guide&table_id=12&product_id=34'
		)
	})

	test('works with subdirectory language URLs', () => {
		expect(
			buildBlocksyAjaxUrl(
				'get_mega_menu_content',
				{},
				{
					blocksy_ajax_url: 'https://example.com/fr/',
					ajax_url: 'https://example.com/wp-admin/admin-ajax.php'
				}
			)
		).toBe(
			'https://example.com/fr/?blocksy_ajax_action=get_mega_menu_content'
		)
	})

	test('derives site root from ajax_url when blocksy_ajax_url is absent', () => {
		expect(
			buildBlocksyAjaxUrl(
				'get_popup_content',
				{ table_id: '5' },
				{
					ajax_url: 'https://example.com/blog/wp-admin/admin-ajax.php'
				}
			)
		).toBe(
			'https://example.com/blog/?blocksy_ajax_action=get_popup_content&table_id=5'
		)
	})

	test('falls back to site root when no localizations are present', () => {
		expect(buildBlocksyAjaxUrl('get_popup_content', {}, {})).toBe(
			'/?blocksy_ajax_action=get_popup_content'
		)
	})

	test('omits null and undefined parameters', () => {
		expect(
			buildBlocksyAjaxUrl(
				'get_woo_size_guide',
				{
					table_id: '12',
					product_id: undefined,
					lang: null
				},
				{
					blocksy_ajax_url: 'https://example.com/',
					ajax_url: 'https://example.com/wp-admin/admin-ajax.php'
				}
			)
		).toBe(
			'https://example.com/?blocksy_ajax_action=get_woo_size_guide&table_id=12'
		)
	})
})
