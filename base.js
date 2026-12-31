import neostandard, { plugins } from 'neostandard'
import { importX } from 'eslint-plugin-import-x'
import { error, always, off } from './constants.js'

/** @param {{ ts?: boolean }} [options] @returns {import('eslint').Linter.Config[]} */
export default function base ({ ts = false } = {}) {
  return [
    ...neostandard({ ts, files: [ '**/*.svelte' ] }),
    plugins.promise.configs['flat/recommended'],
    {
      plugins: { 'import-x': importX },
      rules: {
        'import-x/export': error,
        'import-x/first': error,
        'import-x/no-absolute-path': [ error, { esmodule: true, commonjs: true, amd: false } ],
        'import-x/no-duplicates': error,
        'import-x/no-named-default': error,
        'import-x/no-webpack-loader-syntax': error
      }
    },
    {
      plugins: { '@stylistic': plugins['@stylistic'] },
      rules: {
        '@stylistic/array-bracket-spacing': [ error, always, { objectsInArrays: true, arraysInArrays: true } ],
        'promise/always-return': off,
        curly: error
      }
    }
  ]
}
