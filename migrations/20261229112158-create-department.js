'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('departments', 
      { 
        id: { 
          type: Sequelize.INTEGER, 
          autoIncrement: true, 
          primaryKey: true,
          allowNull: false
        },
        department_name: {
          type: Sequelize.STRING(100),
          allowNull: false
        },
        description:{
          type: Sequelize.TEXT(),
          allowNull: true
        },
        status: {
          type: Sequelize.ENUM('active', 'inactive'),
          allowNull: false,
          defaultValue: 'active'
        }
      });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('departments');
  }
};
