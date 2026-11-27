// Objects inherit properties and methods from their prototype chain.
function Student(name, track) {
  this.name = name;
  this.track = track;
}

Student.prototype.introduce = function () {
  return `${this.name} is studying ${this.track}.`;
};

const s1 = new Student('Nadia', 'Frontend');
const s2 = new Student('Omar', 'Backend');

console.log(s1.introduce());
console.log(s2.introduce());
console.log(Object.getPrototypeOf(s1) === Student.prototype);
