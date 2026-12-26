const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Faculty = require('./faculty.model')(sequelize, Sequelize);
const Building = require('./building.model')(sequelize, Sequelize);
const Semester = require('./semester.model')(sequelize, Sequelize);
const Scholarship = require('./scholarship.model')(sequelize, Sequelize);
const Parent = require('./parent.model')(sequelize, Sequelize);
const LibraryBook = require('./libraryBook.model')(sequelize, Sequelize);
const Department = require('./department.model')(sequelize, Sequelize);
const Room = require('./room.model')(sequelize, Sequelize);
const Program = require('./program.model')(sequelize, Sequelize);
const Teacher = require('./teacher.model')(sequelize, Sequelize);
const Course = require('./course.model')(sequelize, Sequelize);
const Group = require('./group.model')(sequelize, Sequelize);
const CoursePrerequisite = require('./coursePrerequisite.model')(sequelize, Sequelize);
const Student = require('./student.model')(sequelize, Sequelize);
const StudentProfile = require('./studentProfile.model')(sequelize, Sequelize);
const StudentParent = require('./studentParent.model')(sequelize, Sequelize);
const CourseOffering = require('./courseOffering.model')(sequelize, Sequelize);
const Enrollment = require('./enrollment.model')(sequelize, Sequelize);
const Schedule = require('./schedule.model')(sequelize, Sequelize);
const Lesson = require('./lesson.model')(sequelize, Sequelize);
const Assignment = require('./assignment.model')(sequelize, Sequelize);
const Exam = require('./exam.model')(sequelize, Sequelize);
const Attendance = require('./attendance.model')(sequelize, Sequelize);
const Submission = require('./submission.model')(sequelize, Sequelize);
const ExamResult = require('./examResult.model')(sequelize, Sequelize);
const StudentScholarship = require('./studentScholarship.model')(sequelize, Sequelize);
const TuitionPayment = require('./tuitionPayment.model')(sequelize, Sequelize);
const BookLoan = require('./bookLoan.model')(sequelize, Sequelize);

Faculty.associate(sequelize.models);
Building.associate(sequelize.models);
Semester.associate(sequelize.models);
Scholarship.associate(sequelize.models);
Parent.associate(sequelize.models);
LibraryBook.associate(sequelize.models);
Department.associate(sequelize.models);
Room.associate(sequelize.models);
Program.associate(sequelize.models);
Teacher.associate(sequelize.models);
Course.associate(sequelize.models);
Group.associate(sequelize.models);
CoursePrerequisite.associate(sequelize.models);
Student.associate(sequelize.models);
StudentProfile.associate(sequelize.models);
StudentParent.associate(sequelize.models);
CourseOffering.associate(sequelize.models);
Enrollment.associate(sequelize.models);
Schedule.associate(sequelize.models);
Lesson.associate(sequelize.models);
Assignment.associate(sequelize.models);
Exam.associate(sequelize.models);
Attendance.associate(sequelize.models);
Submission.associate(sequelize.models);
ExamResult.associate(sequelize.models);
StudentScholarship.associate(sequelize.models);
TuitionPayment.associate(sequelize.models);
BookLoan.associate(sequelize.models);

module.exports = {
  sequelize,
  Faculty,
  Building,
  Semester,
  Scholarship,
  Parent,
  LibraryBook,
  Department,
  Room,
  Program,
  Teacher,
  Course,
  Group,
  CoursePrerequisite,
  Student,
  StudentProfile,
  StudentParent,
  CourseOffering,
  Enrollment,
  Schedule,
  Lesson,
  Assignment,
  Exam,
  Attendance,
  Submission,
  ExamResult,
  StudentScholarship,
  TuitionPayment,
  BookLoan,
};
