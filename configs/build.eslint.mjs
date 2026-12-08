/********************************************************************************
 * Copyright (C) 2026 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/

import baseConfig from './base.eslint.mjs';
import errorsConfig from './errors.eslint.mjs';

/** @type {import('eslint').Linter.Config[]} */
export default [
    ...baseConfig,
    ...errorsConfig
];
