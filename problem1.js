import academy from "./data.js"

//Total Courses
function totalNoOfCourses(academy) {
  return academy.courses.length;
}

//Total Students

function totalStudents(academy) {
  let studentCount = 0;
  academy.courses.forEach(course => { studentCount += course.students.length })
  return studentCount;
}

//Total instructors

function totalInstructors(academy) {
  let instructorCount = 0;
  academy.courses.forEach(course => {
    if (course.instructor) {
      instructorCount++;
    }
  })

  return instructorCount;

}

// Total Assignments

function getTotalAssignments(academy) {
    let count = 0;

    academy.courses.forEach(course => {
        course.students.forEach(student => {
            count += student.assignments.length;
        });
    });

    return count;
}

//Total Projects

function getTotalProjects(academy) {
  let count = 0;
  academy.courses.forEach(course => {
    course.students.forEach(student => {
      count += student.projects.length;
    })
  })
  return count;
}
console.log(totalNoOfCourses(academy));
console.log(totalStudents(academy));
console.log(totalInstructors(academy));
console.log(getTotalAssignments(academy));
console.log(getTotalProjects(academy))
