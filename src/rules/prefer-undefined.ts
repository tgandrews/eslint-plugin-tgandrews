import type { Node } from 'estree';
import { callName } from '../call-name';
import type { Rule } from 'eslint';
const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { absent: 'Use undefined for absent local values.' },
  },
  create(context) {
    function check(node: Node | null | undefined) {
      if (node?.type === 'Literal' && node.value === null) {
        context.report({ node, messageId: 'absent' });
      }
    }

    return {
      VariableDeclarator(node) {
        check(node.init);
      },
      AssignmentExpression(node) {
        const { left } = node;
        if (
          left.type === 'Identifier' ||
          (left.type === 'MemberExpression' &&
            left.property.type === 'Identifier' &&
            left.property.name === 'current')
        )
          check(node.right);
      },
      CallExpression(node) {
        const name = callName(node);
        if (name === 'useState' || name === 'useRef') check(node.arguments[0]);
      },
    };
  },
};

export default rule;
