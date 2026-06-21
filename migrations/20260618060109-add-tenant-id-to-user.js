'use strict';
import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default{
 up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('users', 'tenant_id', {
      type: DataTypes.UUID,
      references: {
        model: 'tenant',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('users', 'tenant_id');
  },
};