import academy from "./data.js"

function getUniqueSkills() {
  academy.courses.flatMap(course => course.students)
    .map(student => console.log([...new Set(student.skills)]))
}

console.log(getUniqueSkills());
