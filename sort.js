const numbers = [6, 1, 4, 2, 5];
// console.log(numbers);
// numbers.sort();
// console.log(numbers);

const friends = ["David", "Shawn", "Bob", "Mike", "Andrew"];
// console.log(friends);
// friends.sort();
// console.log(friends);

const ages = [100, 5, 1, 15, 8, 2, 28];
// console.log(ages);
// ages.sort();
// console.log(ages);

// Ascending
const sorted_ages = ages.sort(function (a, b) {
  return a - b;
});
// console.log(sorted_ages);

// Descending
const sorted_ages_desc = ages.sort(function (a, b) {
  return b - a;
});
console.log(sorted_ages_desc);
