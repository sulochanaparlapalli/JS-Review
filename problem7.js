import academy from "./data.js"

function getStudentsByCity() {
  return academy.courses.flatMap(course => course.students)
    .reduce((result, student) => {
      const city = student.contact.city;

      if (!result[city]) {
        result[city] = [];
      }

      result[city].push(student.name);
      return result;

    }, {})
}

console.log(getStudentsByCity());
