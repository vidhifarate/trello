'use strict';

import { DataTypes } from 'sequelize';
/** @type {import('sequelize-cli').Migration} */
 export default{
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable('project_members',{
       id: {
            allowNull: false,
            primaryKey: true,
            type: DataTypes.UUID,
            defaultValue: Sequelize.Sequelize.fn('uuidv4')
          },
          user_id: {
           allowNull: false,
            type: DataTypes.UUID,
            references: {
              model: 'users',
              key: 'id'
            }
          },
          project_id: {
            type: DataTypes.UUID,
            allowNull: false,
            referances: {
              model: 'projects',
              key: 'id'
            }
    
          },
          created_at: {
            allowNull: false,
            type: DataTypes.DATE,
            defaultValue: Sequelize.Sequelize.fn('now')
          },
          updated_at: {
            allowNull: false,
            type: DataTypes.DATE,
            defaultValue: Sequelize.Sequelize.fn('now')
          },
          created_by: {
            allowNull: false,
            type: DataTypes.UUID,
            references: {
              model: 'users',
              key: 'id'
            }
    
          },
          updated_by: {
            allowNull: false,
            type: DataTypes.UUID,
            references: {
              model: 'users',
              key: 'id'
            }
    
          }
   })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('project_members')
  }
};
