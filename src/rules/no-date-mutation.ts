import type { Rule } from 'eslint';
const dateSetter =
  /^set((UTC)?(FullYear|Month|Date|Hours|Minutes|Seconds|Milliseconds)|Time|Year)$/;

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { immutable: 'Construct a new Date instead of mutating it with {{method}}.' },
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.type !== 'MemberExpression') return;
        const { computed, property } = node.callee;
        let method;
        if (!computed && property.type === 'Identifier') method = property.name;
        if (computed && property.type === 'Literal') method = property.value;
        if (typeof method !== 'string' || !dateSetter.test(method)) return;
        context.report({ node, messageId: 'immutable', data: { method } });
      },
    };
  },
};

export default rule;
