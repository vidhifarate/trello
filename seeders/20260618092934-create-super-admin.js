'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

  
await queryInterface.bulkInsert('users', [{

  name: 'vd',
  email: 'vidhi.farate@coditas.com',
  password: '$2y$05$NWZQGQHIHbdEKOmI2ov5zOsoDROVNKulXs6pnF3Qrw7IPvEsnDgra',
  role: 'super_admin',

  created_at: new Date(),
  updated_at: new Date()
}]);

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
