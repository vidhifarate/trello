import type { UUID } from "node:crypto";
import { DataTypes, Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../connecions/pg.connection.js";
import { subscribe } from "node:diagnostics_channel";

export class Subscription extends Model<InferAttributes<Subscription>,InferCreationAttributes<Subscription>>{
  declare id:CreationOptional<string>
  declare subscription :string
}


Subscription.init({
  id:{
    type:DataTypes.UUID,
    primaryKey:true,
    defaultValue:crypto.randomUUID()
  },
  subscription:{
    type:DataTypes.STRING,
    allowNull:false
  }
},{
  sequelize,
  tableName:"subscription",
  timestamps:true
})

// const basic= await Subscription.create({subscription:"basic"})