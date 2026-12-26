const { Op, Sequelize } = require('sequelize');
const { ExamResult, Student, Exam } = require('../models');
const { createSchema, updateSchema } = require('../validations/examResult.validation');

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
        ? 'Cannot delete exam result because it is referenced by other records'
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
    const item = await ExamResult.create(value);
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
    for (const key of ['exam_id', 'student_id']) {
      if (req.query[key] === undefined) continue;
      const id = parseId(req.query[key]);
      if (!id) {
        return res.status(400).json({ success: false, message: 'Invalid filter: ' + key });
      }
      where[key] = id;
    }

    const { count, rows } = await ExamResult.findAndCountAll({
      where,
      include: [
        { model: Student, as: 'student' },
        { model: Exam, as: 'exam' },
      ],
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
    for (const key of ['exam_id', 'student_id']) {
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
        Sequelize.where(Sequelize.cast(Sequelize.col('ExamResult.score'), 'text'), { [Op.iLike]: pattern }),
        Sequelize.where(Sequelize.cast(Sequelize.col('ExamResult.is_retake'), 'text'), { [Op.iLike]: pattern }),
      ];
      const id = parseId(rawSearch);
      if (id) {
        where[Op.or].push({ id: id });
        where[Op.or].push({ exam_id: id });
        where[Op.or].push({ student_id: id });
      }
    }

    const { count, rows } = await ExamResult.findAndCountAll({
      where,
      include: [
        { model: Student, as: 'student' },
        { model: Exam, as: 'exam' },
      ],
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
    const item = await ExamResult.findByPk(id, {
      include: [
        { model: Student, as: 'student' },
        { model: Exam, as: 'exam' },
      ],
    });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Exam result not found' });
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
    const { error, value } = updateSchema.validate(req.body, {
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
    const item = await ExamResult.findByPk(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Exam result not found' });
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
    const item = await ExamResult.findByPk(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Exam result not found' });
    }
    await item.destroy();
    return res.status(200).json({ success: true, message: 'Exam result deleted successfully' });
  } catch (error) {
    return handleError(res, error, true);
  }
};
