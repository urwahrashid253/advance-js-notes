// Custom iterable object using Symbol.iterator
const range = {
  start: 1,
  end: 4,
  [Symbol.iterator]() {
    let current = this.start;
    const last = this.end;

    return {
      next() {
        if (current <= last) {
          return { value: current++, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const num of range) {
  console.log('Range value:', num);
}

// Generator function using yield
function* taskSteps() {
  yield 'Read topic notes';
  yield 'Write small example';
  yield 'Test in console';
}

const steps = taskSteps();
console.log(steps.next().value);
console.log(steps.next().value);
console.log(steps.next().value);
