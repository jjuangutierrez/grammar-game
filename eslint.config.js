import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'

// Reusable import restrictions for the folder boundaries (see CLAUDE.md).
const noThree = { group: ['three', 'three/**'], message: 'Only src/scene/ may import three.' }
const noScene = { group: ['**/scene', '**/scene/**'], message: 'Only main.ts may import from scene/.' }
const noUi = { group: ['**/ui', '**/ui/**'], message: 'Only main.ts may import from ui/.' }
const gameTypesOnly = {
  group: ['**/game', '**/game/**'],
  allowTypeImports: true,
  message: 'Use `import type` from game/. Runtime calls come in as callbacks from main.ts.',
}

export default tseslint.config(
  { ignores: ['dist'] },
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { globals: globals.browser },
    rules: {
      'max-lines': ['warn', { max: 250, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    files: ['src/game/**/*.ts'],
    rules: { '@typescript-eslint/no-restricted-imports': ['error', { patterns: [noThree, noScene, noUi] }] },
  },
  {
    files: ['src/scene/**/*.ts'],
    rules: { '@typescript-eslint/no-restricted-imports': ['error', { patterns: [noUi, gameTypesOnly] }] },
  },
  {
    files: ['src/ui/**/*.ts'],
    rules: { '@typescript-eslint/no-restricted-imports': ['error', { patterns: [noThree, noScene, gameTypesOnly] }] },
  },
)
