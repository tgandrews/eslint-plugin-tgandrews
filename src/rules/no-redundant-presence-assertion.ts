import type { Rule } from 'eslint';
import type { CallExpression } from 'estree';
import { callName } from '../call-name';

function presenceExpectation(node: CallExpression) {
  const { callee } = node;
  if (
    callee.type !== 'MemberExpression' ||
    callee.computed ||
    callee.property.type !== 'Identifier'
  )
    return;
  const matcher = callee.property.name;
  const target = callee.object;
  if (matcher === 'toBeTruthy' || matcher === 'toBeDefined') return target;
  if (
    matcher === 'toBeNull' &&
    target.type === 'MemberExpression' &&
    !target.computed &&
    target.property.type === 'Identifier' &&
    target.property.name === 'not'
  )
    return target.object;
}

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { redundant: '{{query}} already throws if no element matches. Call it directly.' },
  },
  create(context) {
    return {
      CallExpression(node) {
        const expectation = presenceExpectation(node);
        if (
          expectation?.type !== 'CallExpression' ||
          expectation.callee.type !== 'Identifier' ||
          expectation.callee.name !== 'expect'
        )
          return;
        const query = expectation.arguments[0];
        if (query?.type !== 'CallExpression') return;
        const name = callName(query);
        if (!name || !/^get(All)?By[A-Z]/.test(name)) return;
        context.report({ node, messageId: 'redundant', data: { query: name } });
      },
    };
  },
};

export default rule;
