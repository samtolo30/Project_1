/**
 * Define the Course and Assignment concepts using the constructor functions
 */

// create the objects using the constructor functions

// Constructor for Assignment objects
function Assignment(title, dueDate) {
    // Instance properties
    this.title = title;
    this.dueDate = dueDate;
}

// Shared Assignment method placed on the prototype
Assignment.prototype.printAssignment = function () {
    console.log(
        '   Title: ' + this.title + ' | Due Date: ' + this.dueDate
    );
};

// Constructor for Course objects
function Course(courseName, instructor, creditHours, assignments) {
    // Instance properties
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    // Expecting an array of Assignment objects
    this.assignments = assignments;
}

// Shared Course method placed on the prototype
Course.prototype.courseInfo = function () {
    console.log(
        'Course: ' + this.courseName +
        ' | Instructor: ' + this.instructor +
        ' | Credit Hours: ' + this.creditHours
    );
    console.log('Assignments >>>');

    // Call assignment method for each assignment
    for (let a of this.assignments)
        a.printAssignment();
};

// Create Assignment objects using the Assignment constructor
let a1 = new Assignment('Project Proposal', 'Jan 15');
let a2 = new Assignment('Midterm Report', 'Feb 20');
let a3 = new Assignment('Final Report', 'Mar 30');
let a4 = new Assignment('Presentation', 'Apr 10');

// Create Course objects using the Course constructor
let c1 = new Course('Software Engineering', 'Dr. Pepper', 3, [a1, a2]);
let c2 = new Course('Data Science', 'Dr. Evil', 6, [a3, a4]);

// Display info
c1.courseInfo();
c2.courseInfo();

