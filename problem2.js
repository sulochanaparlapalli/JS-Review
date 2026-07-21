import academy from "./data.js"

function getStudentsList(academy) {
  return academy.courses.flatMap(course =>
    course.students.filter(student =>
      student.active && Number(student.attendance) > 90 &&
      student.cgpa > 8.5 && student.skills.includes("JavaScript")
    )
      .map(student => ({
        name: student.name,
        course: course.title,
        instructor: course.instructor.name
      }))
  );
}

console.log(getStudentsList(academy))
