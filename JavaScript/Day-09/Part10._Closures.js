/**
 * 10. Closures
 * Closures are a little difficult initially, so take your time.
 * A closure happens when an inner function remembers and accesses variables from its outer function, even after the outer function has finished executing.
 */

// Example

function outerFunction() {
  let count = 0;

  function innerFunction() {
    count++;
    console.log(count);
  }

  return innerFunction;
}

const counter = outerFunction();

counter();
counter();
counter();
