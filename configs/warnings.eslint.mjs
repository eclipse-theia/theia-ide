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
            'no-eval': 'warn',
            'no-implied-eval': 'warn'
        }
    },
    {
        files: ['**/*.{ts,tsx}'],
        rules: {
            '@typescript-eslint/await-thenable': 'warn',
            '@typescript-eslint/no-deprecated': 'warn',
            'no-return-await': 'warn'
        }
    }
];
