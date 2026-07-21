import academy from "./data.js"


function getAttendance(academy) {
  return academy.courses.flatMap(course =>
    course.students.map(student => Number(student.attendance)
    )
  );
}

console.log(getAttendance(academy));
