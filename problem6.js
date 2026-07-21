import academy from "./data.js";

function getStudentReports() {
    return academy.courses.flatMap(course =>
        course.students.map(student => ({
            student: student.name,
            course: course.title,
            completedAssignments: student.assignments.filter(
                assignment => assignment.submitted
            ).length,
            pendingAssignments: student.assignments.filter(
                assignment => !assignment.submitted
            ).length,
            completedProjects: student.projects.filter(
                project => project.completed
            ).length,
            pendingProjects: student.projects.filter(
                project => !project.completed
            ).length,
            uniqueSkills: [...new Set(student.skills)].length,
            certificationsCompleted: (student.certifications ?? []).filter(
                certification => certification.completed
            ).length,
            feesDue: student.fees.due
        }))
    );
}

console.log(getStudentReports());
