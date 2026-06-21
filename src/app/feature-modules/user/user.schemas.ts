import { DataTypes, Model, Sequelize, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import { email } from "zod";
import  {Role} from "../role/roles.schemas.js";
import  {Tenants} from "../tenant/tenant.schemas.js";
import type { UUID } from "node:crypto";

export class Users extends Model<InferAttributes<Users>,InferCreationAttributes<Users>>{
  declare id : CreationOptional<string>
  declare name :string
  declare email:string
  declare password:string
  declare role :string
  declare tenant_id :ForeignKey<Tenants["id"]>
  declare pwd_version:number 
    declare created_by :ForeignKey<Users["id"]>
  declare updated_by:ForeignKey<Users["id"]>
  declare created_at:CreationOptional<string>
  declare updated_at:CreationOptional<string>


}

Users.init({
  id:{
    type:DataTypes.UUID,
    primaryKey:true,
    defaultValue:Sequelize.fn('uuidv4')
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false

  },
  email:{
    type:DataTypes.STRING,
    allowNull:false
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false
  },
  role:{
    type:DataTypes.ENUM("super_admin","company_admin","member"),
    allowNull:false,
  
  },
  tenant_id:{
    type:DataTypes.UUID,
    allowNull:true,
    references:{model: Tenants, key: "id"}
  },
  pwd_version: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0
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
  }
},{
  sequelize,
  tableName:"users",
  timestamps:false
});

// sequelize.sync();
// Users.create({
// name:'mohit',email:'mohit.gupta@coditas.com',password:'password',role:'member',tenant_id:'2d7249ee-393c-4643-a4bf-360f7d02b301',pwd_version:0
// })

// Users.create({
// name:'darshan',email:'darshan.deashmukh@coditas.com',password:'password',role:'member',tenant_id:'2d7249ee-393c-4643-a4bf-360f7d02b301',pwd_version:0
// })