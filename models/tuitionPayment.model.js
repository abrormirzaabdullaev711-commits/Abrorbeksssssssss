module.exports = (sequelize, DataTypes) => {
  const TuitionPayment = sequelize.define('TuitionPayment', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    semester_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'semesters', key: 'id' },
    },
    amount: { type: DataTypes.DECIMAL(12,2), allowNull: false },
    method: { type: DataTypes.STRING(20), allowNull: false },
    paid_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  }, {
    tableName: 'tuition_payments',
    timestamps: false,
  });

  TuitionPayment.associate = (models) => {
    TuitionPayment.belongsTo(models.Semester, { as: 'semester', foreignKey: 'semester_id' });
    TuitionPayment.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
  };

  return TuitionPayment;
};
