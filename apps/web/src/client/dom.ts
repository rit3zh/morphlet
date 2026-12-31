const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Finds one element, or says which one is missing from the markup. */
function get<T extends Element = HTMLElement>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Missing ${selector}`);
  }
  return element;
}

export { get, reducedMotion };
