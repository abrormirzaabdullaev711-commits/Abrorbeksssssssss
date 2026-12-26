module.exports = (sequelize, DataTypes) => {
  const StudentParent = sequelize.define('StudentParent', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    parent_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'parents', key: 'id' },
    },
    relation: { type: DataTypes.STRING(20), allowNull: false },
  }, {
    tableName: 'student_parents',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['student_id', 'parent_id'] },
    ],
  });

  StudentParent.associate = (models) => {
    StudentParent.belongsTo(models.Parent, { as: 'parent', foreignKey: 'parent_id' });
    StudentParent.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
  };

  return StudentParent;
};
