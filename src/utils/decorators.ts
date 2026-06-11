import { test } from '@playwright/test';

// Wraps a page method in test.step() so it appears as a named step in the HTML report.
export function step(
  target: (...args: any[]) => Promise<any>,
  context: ClassMethodDecoratorContext,
) {
  return function replacementMethod(this: { constructor: { name: string } }, ...args: any[]) {
    const stepName = `${this.constructor.name}.${String(context.name)}`;
    return test.step(stepName, () => target.apply(this, args));
  };
}
