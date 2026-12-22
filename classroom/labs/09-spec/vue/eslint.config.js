import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// 프로젝트 규칙 - AGENTS.md의 "금액은 formatPrice로 표시한다"를 검사로 옮김
const price = [
  { selector: "CallExpression[callee.property.name='toLocaleString']", message: '금액은 formatPrice로 표시한다 (AGENTS.md)' },
  { selector: "MemberExpression[object.name='Intl']", message: '금액은 formatPrice로 표시한다 (AGENTS.md)' },
]

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    languageOptions: { globals: globals.browser, parserOptions: { parser: tseslint.parser } },
    rules: {
      'no-restricted-syntax': ['error', ...price], // <script>와 .ts 파일
      'vue/no-restricted-syntax': ['error', ...price], // <template>
    },
  },
  // formatPrice가 있는 파일 - 규칙이 가리키는 원본이므로 예외
  { files: ['src/shared/menus.ts'], rules: { 'no-restricted-syntax': 'off' } },
)
