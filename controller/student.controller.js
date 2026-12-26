const { Op, Sequelize } = require('sequelize');
const { Student, Group, StudentProfile, StudentParent, Enrollment, Attendance, Submission, ExamResult, StudentScholarship, TuitionPayment, BookLoan } = require('../models');
const { createSchema, updateSchema } = require('../validations/student.validation');

function parseId(raw) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}

function handleError(res, error, isDelete = false) {
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      details: error.errors.map(e => e.message),
    });
  }
  if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      message: 'Duplicate record violates unique constraint',
      details: error.errors.map(e => e.message),
    });
  }
  if (error.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(isDelete ? 409 : 400).json({
      success: false,
      message: isDelete
        ? 'Cannot delete student because it is referenced by other records'
        : 'Invalid foreign key reference',
    });
  }
  if (error.name === 'SequelizeDatabaseError') {
    return res.status(400).json({ success: false, message: 'Database rejected the request' });
  }
  return res.status(500).json({ success: false, message: 'Internal server error' });
}

exports.create = async (req, res) => {
  try {
    const { error, value } = createSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(detail => detail.context?.reason || detail.message),
      });
    }
    const item = await Student.create(value);
    return res.status(201).json({ success: true, data: item });
  } catch (error) {
    return handleError(res, error);
  }
};

exports.getAll = async (req, res) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 100, 1), 500);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const offset = (page - 1) * limit;
    if (!Number.isSafeInteger(offset)) {
      return res.status(400).json({ success: false, message: 'Invalid page number' });
    }
    const where = {};
    for (const key of ['group_id']) {
      if (req.query[key] === undefined) continue;
      const id = parseId(req.query[key]);
      if (!id) {
        return res.status(400).json({ success: false, message: 'Invalid filter: ' + key });
      }
      where[key] = id;
    }

    const { count, rows } = await Student.findAndCountAll({
      where,
      include: [{ model: Group, as: 'group' }],
      limit,
      offset,
      order: [['id', 'ASC']],
    });
    return res.status(200).json({
      success: true,
      data: rows,
      meta: { total: count, page, limit, totalPages: Math.ceil(count / limit) },
    });
  } catch (error) {
    return handleError(res, error);
  }
};

exports.search = async (req, res) => {
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 100, 1), 500);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const offset = (page - 1) * limit;
    if (!Number.isSafeInteger(offset)) {
      return res.status(400).json({ success: false, message: 'Invalid page number' });
    }
    const where = {};
    for (const key of ['group_id']) {
      if (req.query[key] === undefined) continue;
      const id = parseId(req.query[key]);
      if (!id) {
        return res.status(400).json({ success: false, message: 'Invalid filter: ' + key });
      }
      where[key] = id;
    }

    const searchText = req.query.search ?? req.query.q;
    const rawSearch = typeof searchText === 'string' ? searchText.trim() : '';
    if (rawSearch.length > 100 || rawSearch.includes('\0')) {
      return res.status(400).json({ success: false, message: 'Invalid search text' });
    }
    if (rawSearch) {
      const pattern = '%' + rawSearch.replace(/[\\%_]/g, char => '\\' + char) + '%';
      where[Op.or] = [
        { first_name: { [Op.iLike]: pattern } },
        { last_name: { [Op.iLike]: pattern } },
        { gender: { [Op.iLike]: pattern } },
        { email: { [Op.iLike]: pattern } },
        { phone_number: { [Op.iLike]: pattern } },
        { status: { [Op.iLike]: pattern } },
        Sequelize.where(Sequelize.fn('concat_ws', ' ', Sequelize.col('Student.first_name'), Sequelize.col('Student.last_name')), { [Op.iLike]: pattern }),
      ];
      const id = parseId(rawSearch);
      if (id) {
        where[Op.or].push({ id: id });
        where[Op.or].push({ group_id: id });
      }
    }

    const { count, rows } = await Student.findAndCountAll({
      where,
      include: [{ model: Group, as: 'group' }],
      limit,
      offset,
      order: [['id', 'ASC']],
    });
    return res.status(200).json({
      success: true,
      data: rows,
      meta: { total: count, page, limit, totalPages: Math.ceil(count / limit) },
    });
  } catch (error) {
    return handleError(res, error);
  }
};

exports.getById = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid id parameter' });
    }
    const item = await Student.findByPk(id, {
      include: [
        { model: Group, as: 'group' },
        { model: StudentProfile, as: 'profiles', separate: true },
        { model: StudentParent, as: 'student_parents', separate: true },
        { model: Enrollment, as: 'enrollments', separate: true },
        { model: Attendance, as: 'attendance', separate: true },
        { model: Submission, as: 'submissions', separate: true },
        { model: ExamResult, as: 'exam_results', separate: true },
        { model: StudentScholarship, as: 'student_scholarships', separate: true },
        { model: TuitionPayment, as: 'tuition_payments', separate: true },
        { model: BookLoan, as: 'book_loans', separate: true },
      ],
    });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return handleError(res, error);
  }
};

exports.update = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid id parameter' });
    }
    const item = await Student.findByPk(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    const { error, value } = updateSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
      context: item.toJSON(),
    });
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.details.map(detail => detail.context?.reason || detail.message),
      });
    }
    await item.update(value);
    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    return handleError(res, error);
  }
};

exports.remove = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: 'Invalid id parameter' });
    }
    const item = await Student.findByPk(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    await item.destroy();
    return res.status(200).json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    return handleError(res, error, true);
  }
};
