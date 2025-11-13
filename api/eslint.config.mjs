module.exports = {
  root: true,
  env: {
    node: true,
    es2022: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: ['./tsconfig.json'],
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint',
    'import',
    'node',
    'security',
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:node/recommended',
    'plugin:security/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'prettier', // dernière pour neutraliser les règles de style conflictuelles
  ],
  rules: {
    // 🧠 TypeScript
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-explicit-any': 'off',

    // ⚙️ Node & sécurité
    'node/no-unsupported-features/es-syntax': 'off', // autorise import/export ESM
    'node/no-missing-import': 'off',
    'security/detect-object-injection': 'off', // trop strict pour Prisma
    'security/detect-non-literal-fs-filename': 'warn',

    // 📦 Imports
    'import/order': [
      'warn',
      {
        groups: [['builtin', 'external'], ['internal'], ['parent', 'sibling', 'index']],
        'newlines-between': 'always',
      },
    ],

    // 🧹 Autres
    'no-console': 'off', // on garde les console.log en dev
    'no-undef': 'off',
  },
  ignorePatterns: [
    'dist',
    'node_modules',
    'generated',
    'prisma/generated',
  ],
};

