import type { Rule } from 'eslint';
const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { extract: 'Name the intermediate result before passing it to another function.' },
  },
  create(context) {
    return {
      'CallExpression > CallExpression.arguments'(node: Rule.Node) {
        context.report({ node, messageId: 'extract' });
      },
    };
  },
};

export default rule;
