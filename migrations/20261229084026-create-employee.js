'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.createTable('employees', 
      { 
        id: { 
          type: Sequelize.INTEGER, 
          autoIncrement: true, 
          primaryKey: true,
          allowNull: false
        },
        name: {
          type: Sequelize.STRING(100),
          allowNull: false
        },
        email:{
          type: Sequelize.STRING(150),
          allowNull: false
        },
        phone:{
          type: Sequelize.STRING(20),
          allowNull: true
        },
        password:{
          type: Sequelize.STRING(255),
          allowNull: false
        },
        profile_image:{
          type: Sequelize.STRING(255),
          allowNull: true
        },
        status: {
          type: Sequelize.ENUM('active', 'inactive'),
          allowNull: false,
          defaultValue: 'active'
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE
        }

      });
     
  },

  async down (queryInterface, Sequelize) {

    await queryInterface.dropTable('employees');
   
  }
};
