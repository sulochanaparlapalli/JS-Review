import academy from "./data.js";

function generateStudentIds() {
    return academy.courses.flatMap(course =>
        course.students.map(student => {
            const id =
                course.id +
                "-" +
                student.name.slice(-2).toUpperCase() +
                "-" +
                Math.round(student.cgpa * 10) +
                "-" +
                Number(student.attendance);

            return {
                studentId: id
            };
        })
    );
}

console.log(generateStudentIds());
