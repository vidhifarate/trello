import type { UUID } from "node:crypto";
import { DataTypes, Model, Sequelize, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import type { Tenants } from "../tenant/tenant.schemas.js";
import type { Users } from "../user/user.schemas.js";

export class ProjectMembers extends Model<InferAttributes<ProjectMembers>, InferCreationAttributes<ProjectMembers>> {
  declare id: CreationOptional<string>
  declare user_id: ForeignKey<Users["id"]>
  declare project_id: ForeignKey<Tenants["id"]>
  declare created_by: ForeignKey<Users["id"]>
  declare updated_by: ForeignKey<Users["id"]>
  declare created_at: CreationOptional<Date>
  declare updated_at: CreationOptional<Date>

}

ProjectMembers.init({
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: Sequelize.fn('uuidv4')
  },
  user_id: {
  type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }

  },
  project_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "projects",
      key: "id"
    },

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
  tableName: "project_members",
  timestamps: false
})