import base from './base.js'
import buildSvelteConfig from './svelte.js'
import { plugins } from 'neostandard'
import svelteParser from 'svelte-eslint-parser'
import { off } from './constants.js'

const ts = plugins['typescript-eslint']

/**
 * @param {object} svelteConfig - the project's own svelte.config.js, imported and passed in by the consumer
 * @returns {import('eslint').Linter.Config[]}
 */
export default function buildSvelteTypescriptConfig (svelteConfig) {
  return [
    ...base({ ts: true }),
    ...buildSvelteConfig(svelteConfig),
    ...ts.configs.recommended,
    {
      rules: {
        'no-undef': off
      }
    },
    {
      files: [ '**/*.svelte' ],
      languageOptions: {
        parser: svelteParser,
        parserOptions: {
          parser: ts.parser,
          extraFileExtensions: [ '.svelte' ],
          svelteConfig
        }
      }
    },
    {
      files: [ '**/*.svelte.ts', '**/*.svelte.js' ],
      languageOptions: {
        parser: ts.parser
      }
    }
  ]
}
