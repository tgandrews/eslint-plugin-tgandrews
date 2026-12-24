import type { Rule } from 'eslint';
const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { separate: 'Prefer separate exports over exporting a default object.' },
  },
  create(context) {
    return {
      ExportDefaultDeclaration(node) {
        const { declaration } = node;
        if (declaration.type !== 'ObjectExpression' || declaration.properties.length < 2) return;
        context.report({ node, messageId: 'separate' });
      },
    };
  },
};

export default rule;
