module.exports = (sequelize, DataTypes) => {
  const Room = sequelize.define('Room', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    building_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'buildings', key: 'id' },
    },
    room_number: { type: DataTypes.STRING(10), allowNull: false },
    capacity: { type: DataTypes.INTEGER, allowNull: false },
    room_type: { type: DataTypes.STRING(20), allowNull: false },
    has_projector: { type: DataTypes.BOOLEAN, allowNull: false },
  }, {
    tableName: 'rooms',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['building_id', 'room_number'] },
    ],
  });

  Room.associate = (models) => {
    Room.belongsTo(models.Building, { as: 'building', foreignKey: 'building_id' });
    Room.hasMany(models.Schedule, { as: 'schedules', foreignKey: 'room_id' });
    Room.hasMany(models.Lesson, { as: 'lessons', foreignKey: 'room_id' });
    Room.hasMany(models.Exam, { as: 'exams', foreignKey: 'room_id' });
  };

  return Room;
};
