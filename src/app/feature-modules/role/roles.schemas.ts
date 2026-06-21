import { DataTypes, Model, type CreationOptional, type ForeignKey, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";


export class Role extends Model<InferAttributes<Role>,InferCreationAttributes<Role>>{

  declare id :CreationOptional<string>
  declare name:string
  // declare tenant_id :ForeignKey<Tenant["id"]>

}

Role.init({
  id:{
    type:DataTypes.UUID,
    primaryKey:true,
    defaultValue: DataTypes.UUIDV4
  },
  name:{
    type:DataTypes.STRING,
    allowNull:false
  },
  // tenant_id:{
  //   type:DataTypes.UUID,
  //   allowNull:true,
  //   references:{model: Tenant, key: "id"}
  // }
},{
  sequelize,
  tableName:"role",
  timestamps:true
  
});

// await sequelize.sync();

// await Role.create({
//   name: "admin",
// });