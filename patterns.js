// Module pattern with private state via closure
function createCounter() {
  let count = 0;

  return {
    increment() {
      count += 1;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.getCount());

// Simple publish-subscribe pattern
function createBus() {
  const listeners = {};

  return {
    on(eventName, callback) {
      if (!listeners[eventName]) {
        listeners[eventName] = [];
      }
      listeners[eventName].push(callback);
    },
    emit(eventName, payload) {
      const handlers = listeners[eventName] || [];
      handlers.forEach((fn) => fn(payload));
    }
  };
}

const bus = createBus();
bus.on('saved', (file) => console.log(`Saved ${file}`));
bus.emit('saved', 'notes.js');
