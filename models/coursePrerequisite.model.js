module.exports = (sequelize, DataTypes) => {
  const CoursePrerequisite = sequelize.define('CoursePrerequisite', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'courses', key: 'id' },
    },
    prerequisite_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'courses', key: 'id' },
    },
  }, {
    tableName: 'course_prerequisites',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['course_id', 'prerequisite_id'] },
    ],
  });

  CoursePrerequisite.associate = (models) => {
    CoursePrerequisite.belongsTo(models.Course, { as: 'course', foreignKey: 'course_id' });
    CoursePrerequisite.belongsTo(models.Course, { as: 'prerequisite', foreignKey: 'prerequisite_id' });
  };

  return CoursePrerequisite;
};
