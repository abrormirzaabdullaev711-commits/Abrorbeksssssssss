module.exports = (sequelize, DataTypes) => {
  const Lesson = sequelize.define('Lesson', {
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
    lesson_date: { type: DataTypes.DATEONLY, allowNull: false },
    topic: { type: DataTypes.STRING(200), allowNull: false },
    lesson_type: { type: DataTypes.STRING(20), allowNull: false },
  }, {
    tableName: 'lessons',
    timestamps: false,
  });

  Lesson.associate = (models) => {
    Lesson.belongsTo(models.Room, { as: 'room', foreignKey: 'room_id' });
    Lesson.belongsTo(models.CourseOffering, { as: 'offering', foreignKey: 'offering_id' });
    Lesson.hasMany(models.Attendance, { as: 'attendance', foreignKey: 'lesson_id' });
  };

  return Lesson;
};
