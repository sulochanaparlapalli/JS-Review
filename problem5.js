import academy from "./data.js"

// function getStudents() {
//   return academy.courses.flatMap(course =>
//     course.students.filter(student =>
//       (student.fees.paid < student.fees.total * 0.5) ||(student.fees.due > 25000)
//     )
//     .map(student => ({
//       name: student.name
//     }))
//   )
// }

// console.log(getStudents())

// import academy from "./data.js";

function getStudents() {
    return academy.courses.flatMap(course =>
        course.students
            .filter(student =>
                student.fees.paid < student.fees.total * 0.5 ||
                student.fees.due > 25000
            )
            .map(student => ({
                name: student.name
            }))
    );
}

console.log(getStudents());
