import { Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize"
import { sequelize } from "../../connecions/pg.connection.js"

export class Permission extends Model <InferAttributes<Permission>,InferCreationAttributes<Permission>>{
  declare id : CreationOptional<string>
  declare name :string
  declare isGlobal:boolean


}

Permission.init({
  id:{
    type:"UUID",
    primaryKey:true,
    defaultValue:()=>crypto.randomUUID()
  },
  name:{
    type:"STRING",
    allowNull:false

  },
  isGlobal:{
    type:"BOOLEAN",
    allowNull:false,
    defaultValue:false
  }
 
},{
  sequelize,
  tableName:"permission",
  timestamps:true
})