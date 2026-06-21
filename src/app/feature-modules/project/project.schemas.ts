import { DataTypes, Model, Sequelize, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { Tenants } from "../tenant/tenant.schemas.js";
import type { Users } from "../user/user.schemas.js";
import { sequelize } from "../../connecions/pg.connection.js";

export class Projects extends Model<InferAttributes<Projects>,InferCreationAttributes<Projects>>{
  declare id: CreationOptional<string>
  declare name : string
  declare description :CreationOptional<string>
  declare tenant_id:ForeignKey<Tenants['id']>
  declare created_by :ForeignKey<Users["id"]>
  declare updated_by:ForeignKey<Users["id"]>
  declare created_at:CreationOptional<string>
  declare updated_at:CreationOptional<string>
}

Projects.init({
    id:{
      type:DataTypes.UUID,
      primaryKey:true,
      defaultValue:Sequelize.fn('uuidv4')
    },
    name:{
      type:DataTypes.STRING,
      allowNull:false
  
    },
    description:{
        type:DataTypes.STRING,
      allowNull:true
    },
    tenant_id:{
      type:DataTypes.UUID,
      allowNull:true,
      references:{model: Tenants, key: "id"}
    },
    
    created_by:{
      type:DataTypes.UUID,
      allowNull:true,
      references:{
        model:'users',
        key:'id'
      }
    },
    updated_by:{
      type:DataTypes.UUID,
      allowNull:true,
       references:{
        model:'users',
        key:'id'
      }
    },
    created_at:{
      type:DataTypes.DATE,
      allowNull:true,
      defaultValue:Sequelize.fn('now')
    },
    updated_at:{
      type:DataTypes.DATE,
      allowNull:true,
      defaultValue:Sequelize.fn('now')
    },
   
},
 {
   sequelize,
   tableName: 'projects',
   timestamps: false,
 });