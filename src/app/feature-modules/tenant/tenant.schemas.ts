
import { DataTypes, Model, Sequelize, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import type { Users } from "../user/user.schemas.js";

export class Tenants extends Model<InferAttributes<Tenants>, InferCreationAttributes<Tenants>> {
  declare id: CreationOptional<string>
  declare name: string
  declare subscription: string
  declare logo: string
  declare is_archived: CreationOptional<boolean>
  declare created_by: ForeignKey<Users["id"]>
  declare updated_by: ForeignKey<Users["id"]>
  declare created_at: CreationOptional<Date>
  declare updated_at: CreationOptional<Date>




}

Tenants.init({
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: Sequelize.fn('uuidv4'),
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  subscription: {
    type: DataTypes.ENUM('bare', 'half', 'all'),
    allowNull: false

  },
  logo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  is_archived: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  created_by: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  updated_by: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: Sequelize.fn('now')
  },
  updated_at: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: Sequelize.fn('now')
  }

}, {
  sequelize,
  tableName: "tenant",
  timestamps: false

})

// const tenant1 = await Tenant.create({name:'coditas',subscription_id:'c2d68422-0c7f-4e80-a1ad-89a31cf2c0bc',logo:'wertyuilkjhvc'})