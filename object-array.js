const numbers = [1, 2, 43, 54, 4];
const players = [{}, {}, {}];
const employees = [
  { name: "Mark", designation: "WebDev", salary: 60000 },
  { name: "Rob", designation: "Sr Dev", salary: 80000 },
  { name: "June", designation: "Jr WebDev", salary: 40000 },
];
// console.log(employee[2].designation);

for (const employee of employees) {
  console.log(employee.salary, employee.designation, employee.name);
}
