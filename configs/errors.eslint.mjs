/********************************************************************************
 * Copyright (C) 2026 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        files: ['**/*.{ts,tsx,js,jsx,mjs,cjs}'],
        rules: {
            '@typescript-eslint/consistent-type-definitions': 'error',
            '@stylistic/indent': 'off',
            '@typescript-eslint/no-explicit-any': 'error',
            '@stylistic/quotes': [
                'error',
                'single',
                {
                    avoidEscape: true
                }
            ],
            '@stylistic/semi': [
                'error',
                'always'
            ],
            '@stylistic/type-annotation-spacing': 'error',
            'arrow-body-style': [
                'error',
                'as-needed'
            ],
            'arrow-parens': [
                'error',
                'as-needed'
            ],
            'camelcase': 'off',
            'comma-dangle': 'off',
            'curly': 'error',
            'eol-last': 'error',
            'eqeqeq': [
                'error',
                'smart'
            ],
            'guard-for-in': 'error',
            'id-blacklist': 'off',
            'id-match': 'off',
            'max-len': [
                'error',
                {
                    code: 180
                }
            ],
            'no-magic-numbers': 'off',
            'no-multiple-empty-lines': [
                'error',
                {
                    max: 1
                }
            ],
            'no-new-wrappers': 'error',
            'no-null/no-null': 'error',
            'no-shadow': 'off',
            '@typescript-eslint/no-shadow': [
                'error',
                {
                    hoist: 'all'
                }
            ],
            'no-tabs': 'error',
            'no-throw-literal': 'error',
            'no-trailing-spaces': 'error',
            'no-underscore-dangle': 'off',
            'no-unused-expressions': 'error',
            'no-var': 'error',
            'no-void': 'error',
            'one-var': [
                'error',
                'never'
            ],
            'prefer-const': [
                'error',
                {
                    destructuring: 'all'
                }
            ],
            'radix': 'off',
            'space-before-function-paren': [
                'error',
                {
                    anonymous: 'always',
                    named: 'never',
                    asyncArrow: 'always'
                }
            ],
            'spaced-comment': [
                'error',
                'always',
                {
                    exceptions: [
                        '*',
                        '+',
                        '-',
                        '/'
                    ]
                }
            ],
            '@stylistic/brace-style': [
                'error',
                '1tbs',
                {
                    allowSingleLine: true
                }
            ],
            '@stylistic/comma-spacing': 'error',
            '@stylistic/keyword-spacing': 'error',
            '@stylistic/semi-spacing': 'error',
            '@stylistic/space-before-blocks': 'error',
            '@stylistic/space-infix-ops': 'error',
            'jsdoc/check-alignment': 'error',
            'jsdoc/multiline-blocks': [
                'error',
                {
                    noZeroLineText: true
                }
            ],
            'jsdoc/require-asterisk-prefix': 'error',
            'import/no-extraneous-dependencies': 'error'
        }
    },
    {
        files: ['**/*.{ts,tsx}'],
        rules: {
            'local/file-header': [
                'error',
                {
                    match: 'SPDX-License-Identifier: MIT'
                }
            ],
            '@typescript-eslint/explicit-function-return-type': [
                'error',
                {
                    allowExpressions: true,
                    allowTypedFunctionExpressions: true,
                    allowHigherOrderFunctions: true,
                    allowDirectConstAssertionInArrowFunctions: true,
                    allowConciseArrowFunctionExpressionsStartingWithVoid: true
                }
            ],
            '@typescript-eslint/typedef': [
                'error',
                {
                    propertyDeclaration: true
                }
            ]
        }
    },
    {
        files: ['**/*.{spec,espec,slow-spec}.{js,ts,tsx}'],
        rules: {
            'import/no-extraneous-dependencies': 'off',
            'no-unused-expressions': 'off'
        }
    }
];
