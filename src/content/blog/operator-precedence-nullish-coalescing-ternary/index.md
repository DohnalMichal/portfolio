# Operator Precedence of Nullish Coalescing and Ternary Operators

## The Problem

Today, I learned that you must be careful when you combine the nullish coalescing operator (`??`) with the ternary operator (`? :`). You can combine them, but the result can be different from what you expect.

> Note: I had this problem mostly because I did not fully understand operator precedence. If you do not know which operations JavaScript evaluates first, your code can easily behave in surprising ways. Operator precedence is important for reliable code, so take the time to learn it well.

### Example

```tsx title="example.tsx"
let result = 10 ?? true ? 20 : 30;
```

This is a simplified example. At first, I expected the statement to evaluate to `10`, because `10` is not a nullish value (`null` or `undefined`).

However, it evaluates to `20`.

## Why is That?

This happens because the [nullish coalescing operator (`??`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) has a higher [operator precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence) than the [conditional (ternary) operator (`? :`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator). This means that the `??` operator executes first.

The example evaluates like this:

```tsx title="evaluated-as.tsx"
let result = (10 ?? true) ? 20 : 30; // => 10 ? 20 : 30
```

Because `10` is a [truthy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) value, the ternary operation (`10 ? 20 : 30`) evaluates to `20`.

## The Solution

To get the expected result of `10`, wrap the ternary operation in parentheses:

```tsx title="solution.tsx"
let result = 10 ?? (true ? 20 : 30); // result = 10
```

## The Importance of Operator Precedence

The result was unexpected because JavaScript evaluated the nullish coalescing operator before the ternary operator. This shows why you must understand how JavaScript handles operator precedence. If you know which operations occur first, you can write code that is more predictable and easier to maintain.

## Summary

If you combine the nullish coalescing operator with the ternary operator in JavaScript, operator precedence can give unexpected results. The nullish coalescing operator has a higher precedence, so it executes first. To get the correct result, wrap the ternary operation in parentheses. Most importantly, learn operator precedence well to avoid similar mistakes in the future.
