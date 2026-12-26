module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define('Schedule', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    offering_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'course_offerings', key: 'id' },
    },
    room_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'rooms', key: 'id' },
    },
    week_day: { type: DataTypes.INTEGER, allowNull: false },
    start_time: { type: DataTypes.TIME, allowNull: false },
    end_time: { type: DataTypes.TIME, allowNull: false },
  }, {
    tableName: 'schedules',
    timestamps: false,
  });

  Schedule.associate = (models) => {
    Schedule.belongsTo(models.Room, { as: 'room', foreignKey: 'room_id' });
    Schedule.belongsTo(models.CourseOffering, { as: 'offering', foreignKey: 'offering_id' });
  };

  return Schedule;
};
