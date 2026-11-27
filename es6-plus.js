// Destructuring and spread/rest
const user = {
  username: 'dev_user',
  role: 'learner',
  profile: {
    city: 'Lahore'
  }
};

const { username, role } = user;
const updatedUser = { ...user, active: true };

function sumScores(...scores) {
  return scores.reduce((total, current) => total + current, 0);
}

// Optional chaining and nullish coalescing
const city = user.profile?.city ?? 'Not set';
const zeroItems = 0 ?? 10; // keeps 0 because 0 is not null or undefined

console.log(username, role, city, zeroItems);
console.log(updatedUser.active);
console.log(sumScores(10, 20, 30));
