module.exports = {
    parser: 'babel-eslint',
    parserOptions: {
        ecmaFeatures: {
            legacyDecorators: true,
        },
    },
    extends: ['@vtx/vortex', 'plugin:react/recommended', 'plugin:import/errors'],
    plugins: ['react-hooks'],
    settings: {
        react: {
            version: 'detect',
        },
    },
    globals: {
        OPERATE_INFO: true,
        $sdk: true,
    },
    rules: {
        'import/no-unresolved': [2, { ignore: ['@/'] }],
        'import/named': 'off',
        'react/prop-types': 'off',
        'no-duplicate-imports': 'off',
        'react/display-name': 'off',
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'off',
        "react/jsx-uses-react": "off",
        "react/react-in-jsx-scope": "off"
    },
};
