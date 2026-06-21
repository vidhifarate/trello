'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
 await queryInterface.createTable('tenant',{
  id:{
    allowNull: false,
  primaryKey: true,
  type: DataTypes.UUID,
  defaultValue: Sequelize.Sequelize.fn('uuidv4')    
  },
  name:{
      type:DataTypes.TEXT,
      allowNull:false
  },
   subscription:{
      type:DataTypes.ENUM('bare','half','all'),
      allowNull:false
  
    },
     logo:{
        type:DataTypes.TEXT,
        allowNull:false
      },
      is_archived:{
        type:DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue:false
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
      created_by:{
        allowNull:false,
        type:DataTypes.UUID,
        references:{
          model:'users',
          key:'id'
        }

      },
     updated_by:{
        allowNull:false,
        type:DataTypes.UUID,
        references:{
          model:'users',
          key:'id'
        }
      
 }
}
)

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('tenant');

  }
};
