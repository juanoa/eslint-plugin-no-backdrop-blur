/**
 * ESLint plugin to disallow Tailwind backdrop-blur classes
 * (except backdrop-blur-none and backdrop-blur-0)
 */

const regex = /backdrop-blur-(?!(none|0)\b)\w+/g;

module.exports = {
  rules: {
    "no-backdrop-blur": {
      meta: {
        type: "problem",
        docs: {
          description: "Disallow backdrop-blur Tailwind classes (except backdrop-blur-none and backdrop-blur-0)",
          recommended: true,
        },
        schema: [],
        messages: {
          noBackdropBlur: "Avoid using '{{className}}'. Use backdrop-blur-none or backdrop-blur-0 instead.",
        },
      },
      create(context) {
        function checkValue(value, node) {
          if (typeof value !== "string") return;

          const matches = value.matchAll(regex);
          for (const match of matches) {
            context.report({
              node,
              messageId: "noBackdropBlur",
              data: {
                className: match[0],
              },
            });
          }
        }

        return {
          Literal(node) {
            checkValue(node.value, node);
          },
          TemplateElement(node) {
            checkValue(node.value.raw, node);
          },
        };
      },
    },
  },
};
