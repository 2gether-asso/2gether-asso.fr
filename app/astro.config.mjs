import { defineConfig, envField } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import vue from '@astrojs/vue'

import { i18n } from '/src/config'

// https://astro.build/config
export default defineConfig({
	site: process.env.ASTRO_SITE_URL || 'https://www.2gether-asso.fr',
	base: process.env.ASTRO_BASE_PATH || undefined,
	build: {
		assetsPrefix: process.env.ASTRO_ASSETS_PREFIX || undefined,
	},
	integrations: [vue()],
	vite: {
		plugins: [tailwindcss()],
	},
	i18n: i18n,
	env: {
		schema: {
			// Deployment
			APP_ENV: envField.enum({
				context: 'client',
				access: 'public',
				optional: true,
				values: ['dev', 'test', 'prod'],
				default: 'prod',
			}),
			GITHUB_REPOSITORY_URL: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
			GITHUB_SHA: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
			VERSION_TAG: envField.string({
				context: 'client',
				access: 'public',
				optional: true,
			}),
			// Application (app env vars)
			// Add env vars for your application here.
		},
		validateSecrets: true,
	},
})
