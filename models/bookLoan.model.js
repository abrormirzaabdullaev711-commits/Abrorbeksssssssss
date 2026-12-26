module.exports = (sequelize, DataTypes) => {
  const BookLoan = sequelize.define('BookLoan', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    book_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'library_books', key: 'id' },
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    borrowed_at: { type: DataTypes.DATEONLY, allowNull: false },
    due_date: { type: DataTypes.DATEONLY, allowNull: false },
    returned_at: { type: DataTypes.DATEONLY, allowNull: true },
  }, {
    tableName: 'book_loans',
    timestamps: false,
  });

  BookLoan.associate = (models) => {
    BookLoan.belongsTo(models.LibraryBook, { as: 'book', foreignKey: 'book_id' });
    BookLoan.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
  };

  return BookLoan;
};
