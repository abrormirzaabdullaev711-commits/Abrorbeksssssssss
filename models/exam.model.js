module.exports = (sequelize, DataTypes) => {
  const Exam = sequelize.define('Exam', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'course_offerings', key: 'id' },
    },
    room_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'rooms', key: 'id' },
    },
    exam_type: { type: DataTypes.STRING(20), allowNull: false },
    exam_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    max_score: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: 'exams',
    timestamps: false,
  });

  Exam.associate = (models) => {
    Exam.belongsTo(models.Room, { as: 'room', foreignKey: 'room_id' });
    Exam.belongsTo(models.CourseOffering, { as: 'offering', foreignKey: 'offering_id' });
    Exam.hasMany(models.ExamResult, { as: 'exam_results', foreignKey: 'exam_id' });
  };

  return Exam;
};
