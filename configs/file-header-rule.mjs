/********************************************************************************
 * Copyright (C) 2026 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/

/** @type {import('eslint').Rule.RuleModule} */
export default {
    meta: {
        type: 'layout',
        docs: {
            description: 'Enforce a matching license header comment at the top of the file'
        },
        schema: [
            {
                type: 'object',
                properties: {
                    match: {
                        type: 'string'
                    }
                },
                additionalProperties: false
            }
        ],
        messages: {
            missingHeader: 'File header must match "{{ pattern }}".'
        }
    },
    create(context) {
        const pattern = context.options[0]?.match ?? 'SPDX-License-Identifier: MIT';
        const regex = new RegExp(pattern);

        return {
            Program(node) {
                const sourceCode = context.sourceCode;
                const firstToken = sourceCode.getFirstToken(node);
                const leadingComments = sourceCode
                    .getAllComments()
                    .filter(comment => comment.type !== 'Shebang' && (!firstToken || comment.range[1] <= firstToken.range[0]));

                const hasValidHeader = leadingComments.some(comment => regex.test(comment.value));
                if (!hasValidHeader) {
                    context.report({
                        loc: {
                            start: { line: 1, column: 0 },
                            end: { line: 1, column: 0 }
                        },
                        messageId: 'missingHeader',
                        data: { pattern }
                    });
                }
            }
        };
    }
};
