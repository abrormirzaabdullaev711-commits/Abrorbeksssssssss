module.exports = (sequelize, DataTypes) => {
  const Submission = sequelize.define('Submission', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    assignment_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'assignments', key: 'id' },
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    submitted_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    file_url: { type: DataTypes.STRING(255), allowNull: true },
    score: { type: DataTypes.INTEGER, allowNull: true },
  }, {
    tableName: 'submissions',
    timestamps: false,
  });

  Submission.associate = (models) => {
    Submission.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
    Submission.belongsTo(models.Assignment, { as: 'assignment', foreignKey: 'assignment_id' });
  };

  return Submission;
};
