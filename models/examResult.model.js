module.exports = (sequelize, DataTypes) => {
  const ExamResult = sequelize.define('ExamResult', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    exam_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'exams', key: 'id' },
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    score: { type: DataTypes.INTEGER, allowNull: false },
    is_retake: { type: DataTypes.BOOLEAN, allowNull: false },
  }, {
    tableName: 'exam_results',
    timestamps: false,
  });

  ExamResult.associate = (models) => {
    ExamResult.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
    ExamResult.belongsTo(models.Exam, { as: 'exam', foreignKey: 'exam_id' });
  };

  return ExamResult;
};
