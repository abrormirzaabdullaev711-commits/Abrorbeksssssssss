module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define('Attendance', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    lesson_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'lessons', key: 'id' },
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    is_present: { type: DataTypes.BOOLEAN, allowNull: false },
    reason: { type: DataTypes.STRING(150), allowNull: true },
  }, {
    tableName: 'attendance',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['lesson_id', 'student_id'] },
    ],
  });

  Attendance.associate = (models) => {
    Attendance.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
    Attendance.belongsTo(models.Lesson, { as: 'lesson', foreignKey: 'lesson_id' });
  };

  return Attendance;
};
