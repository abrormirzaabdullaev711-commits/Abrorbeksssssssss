const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    success: true,
    docs: '/api-docs/',
    health: '/health',
    routes: [
      '/api/faculties',
      '/api/buildings',
      '/api/semesters',
      '/api/scholarships',
      '/api/parents',
      '/api/library_books',
      '/api/departments',
      '/api/rooms',
      '/api/programs',
      '/api/teachers',
      '/api/courses',
      '/api/groups',
      '/api/course_prerequisites',
      '/api/students',
      '/api/student_profiles',
      '/api/student_parents',
      '/api/course_offerings',
      '/api/enrollments',
      '/api/schedules',
      '/api/lessons',
      '/api/assignments',
      '/api/exams',
      '/api/attendance',
      '/api/submissions',
      '/api/exam_results',
      '/api/student_scholarships',
      '/api/tuition_payments',
      '/api/book_loans',
    ],
  });
});

router.use('/faculties', require('./faculty.route'));
router.use('/buildings', require('./building.route'));
router.use('/semesters', require('./semester.route'));
router.use('/scholarships', require('./scholarship.route'));
router.use('/parents', require('./parent.route'));
router.use('/library_books', require('./libraryBook.route'));
router.use('/departments', require('./department.route'));
router.use('/rooms', require('./room.route'));
router.use('/programs', require('./program.route'));
router.use('/teachers', require('./teacher.route'));
router.use('/courses', require('./course.route'));
router.use('/groups', require('./group.route'));
router.use('/course_prerequisites', require('./coursePrerequisite.route'));
router.use('/students', require('./student.route'));
router.use('/student_profiles', require('./studentProfile.route'));
router.use('/student_parents', require('./studentParent.route'));
router.use('/course_offerings', require('./courseOffering.route'));
router.use('/enrollments', require('./enrollment.route'));
router.use('/schedules', require('./schedule.route'));
router.use('/lessons', require('./lesson.route'));
router.use('/assignments', require('./assignment.route'));
router.use('/exams', require('./exam.route'));
router.use('/attendance', require('./attendance.route'));
router.use('/submissions', require('./submission.route'));
router.use('/exam_results', require('./examResult.route'));
router.use('/student_scholarships', require('./studentScholarship.route'));
router.use('/tuition_payments', require('./tuitionPayment.route'));
router.use('/book_loans', require('./bookLoan.route'));

module.exports = router;
