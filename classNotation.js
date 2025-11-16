/**
 * Define the Course and Assignment concepts using the class notations
 */

// Create the objects using the classes

// Class representing an Assignment
class Assignment {
    constructor(title, dueDate) {
        // Properties unique to each Assignment object
        this.title = title;
        this.dueDate = dueDate;
    }

    // Method shared by all Assignment instances to print assignment details
    printAssignment() {
        console.log(
            '   Title: ' + this.title + ' | Due Date: ' + this.dueDate
        );
    }
}

// Class representing a Course
class Course {
    constructor(courseName, instructor, creditHours, assignments) {
        // Properties unique to each Course object
        this.courseName = courseName;
        this.instructor = instructor;
        this.creditHours = creditHours;
        // Array of Assignment objects
        this.assignments = assignments;
    }

    // Method shared by all Course instances to print course details
    courseInfo() {
        console.log(
            'Course: ' + this.courseName +
            ' | Instructor: ' + this.instructor +
            ' | Credit Hours: ' + this.creditHours
        );
        console.log('Assignments >>>');

        // Print each assignment in the list
        for (let a of this.assignments)
            a.printAssignment();
    }
}

// Create Assignment objects using the Assignment class
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// Create Course objects using the Course class
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);

// Display info using class methods
c1.courseInfo();
c2.courseInfo();