const academy = {
  name: "NextGen Developers Academy",
  established: 2022,
  branches: [
    {
      city: "Hyderabad",
      address: "Madhapur"
    },
    {
      city: "Bangalore",
      address: "HSR Layout"
    }
  ],

  courses: [
    {
      id: "JS101",
      title: "JavaScript",
      duration: "6 Months",
      instructor: {
        id: 1,
        name: "Rahul Sharma",
        experience: 8
      },

      students: [

        {
          id: 101,
          name: "Akhil",
          age: 21,
          gender: "Male",
          active: true,

          batch: {
            id: "B01",
            name: "Frontend Masters",
            startDate: "2025-01-10",
            endDate: "2025-07-20"
          },

          contact: {
            email: "akhil@gmail.com",
            phone: "9876543210",
            city: "Hyderabad"
          },

          attendance: "92",

          cgpa: 8.4,

          fees: {
            total: 85000,
            paid: 65000,
            due: 20000
          },

          skills: [
            "JavaScript",
            "React",
            "JavaScript",
            "HTML"
          ],

          certifications: [
            {
              title: "React Basics",
              completed: true
            },
            {
              title: "NodeJS",
              completed: false
            }
          ],

          assignments: [
            {
              id: 1,
              title: "Calculator",
              marks: 90,
              submitted: true
            },
            {
              id: 2,
              title: "Todo",
              marks: null,
              submitted: false
            }
          ],

          projects: [
            {
              id: "P1",
              title: "Netflix Clone",
              techStack: [
                "React",
                "Firebase"
              ],
              progress: 85,
              completed: false
            },
            {
              id: "P2",
              title: "Weather App",
              techStack: [
                "JavaScript"
              ],
              progress: 100,
              completed: true
            }
          ]
        },

        {
          id: 102,
          name: "Neha",
          age: 22,
          gender: "Female",
          active: true,

          batch: {
            id: "B01",
            name: "Frontend Masters"
          },

          contact: {
            email: "neha@gmail.com",
            phone: "9876543211",
            city: "Bangalore"
          },

          attendance: 96,

          cgpa: 9.1,

          fees: {
            total: 85000,
            paid: 85000,
            due: 0
          },

          skills: [
            "React",
            "Node",
            "JavaScript"
          ],

          certifications: [],

          assignments: [
            {
              id: 3,
              title: "Portfolio",
              marks: 95,
              submitted: true
            }
          ],

          projects: [
            {
              id: "P3",
              title: "Admin Dashboard",
              techStack: [
                "React",
                "ChartJS"
              ],
              progress: 100,
              completed: true
            }
          ]
        }

      ]
    },

    {
      id: "PY101",
      title: "Python",
      duration: "5 Months",

      instructor: {
        id: 2,
        name: "Priya Nair",
        experience: 10
      },

      students: [
        {
          id: 201,
          name: "Rohan",
          age: 23,
          gender: "Male",
          active: false,

          attendance: "84",

          cgpa: 7.8,

          contact: {
            city: "Hyderabad"
          },

          fees: {
            total: 80000,
            paid: 40000,
            due: 40000
          },

          skills: [
            "Python",
            "SQL"
          ],

          certifications: null,

          assignments: [],

          projects: []
        },

        {
          id: 202,
          name: "Meera",
          age: 20,
          gender: "Female",
          active: true,

          attendance: 91,

          cgpa: 8.9,

          contact: {
            email: "meera@gmail.com",
            city: "Chennai"
          },

          fees: {
            total: 80000,
            paid: 80000,
            due: 0
          },

          skills: [
            "Python",
            "Machine Learning",
            "Python"
          ],

          assignments: [
            {
              id: 8,
              title: "Prediction Model",
              marks: 98,
              submitted: true
            }
          ],

          projects: [
            {
              id: "P5",
              title: "Fraud Detection",
              progress: 95,
              completed: false
            }
          ]
        }
      ]
    }


  ]
};

export default academy;
