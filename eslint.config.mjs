/********************************************************************************
 * Copyright (C) 2026 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/

import buildConfig from './configs/build.eslint.mjs';
import warningsConfig from './configs/warnings.eslint.mjs';

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        ignores: [
            '**/node_modules/**',
            '**/lib/**',
            '**/src-gen/**',
            '**/dist/**',
            'plugins/**',
            '.browser_modules/**'
        ]
    },
    ...buildConfig,
    ...warningsConfig,
    {
        files: ['**/*.{ts,tsx}'],
        languageOptions: {
            parserOptions: {
                tsconfigRootDir: import.meta.dirname,
                project: [
                    './configs/tsconfig.eslint.json',
                    './theia-extensions/*/tsconfig.json',
                    './applications/electron/tsconfig.eslint.json'
                ]
            }
        }
    }
];
