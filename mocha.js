import mocha from 'eslint-plugin-mocha'
import { off } from './constants.js'

/** @type {import('eslint').Linter.Config[]} */
export default [
  mocha.configs.recommended,
  {
    rules: {
      'mocha/no-mocha-arrows': [ off ],
      'mocha/no-setup-in-describe': [ off ]
    }
  }
]
