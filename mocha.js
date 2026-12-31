import mocha from 'eslint-plugin-mocha'
import { off, error } from './constants.js'

/** @type {import('eslint').Linter.Config[]} */
export default [
  mocha.configs.recommended,
  {
    rules: {
      'mocha/no-mocha-arrows': [ off ],
      'mocha/no-setup-in-describe': [ off ],
      'mocha/max-top-level-suites': [ error, { limit: 1 } ],
      'mocha/consistent-spacing-between-blocks': [ error ]
    }
  }
]
