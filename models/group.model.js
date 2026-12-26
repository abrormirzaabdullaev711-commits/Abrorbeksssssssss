module.exports = (sequelize, DataTypes) => {
  const Group = sequelize.define('Group', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    program_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'programs', key: 'id' },
    },
    curator_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'teachers', key: 'id' },
    },
    name: { type: DataTypes.STRING(20), allowNull: false },
    start_year: { type: DataTypes.INTEGER, allowNull: false },
    language: { type: DataTypes.STRING(20), allowNull: false },
  }, {
    tableName: 'groups',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['program_id', 'name', 'start_year'] },
    ],
  });

  Group.associate = (models) => {
    Group.belongsTo(models.Program, { as: 'program', foreignKey: 'program_id' });
    Group.belongsTo(models.Teacher, { as: 'curator', foreignKey: 'curator_id' });
    Group.hasMany(models.Student, { as: 'students', foreignKey: 'group_id' });
  };

  return Group;
};
