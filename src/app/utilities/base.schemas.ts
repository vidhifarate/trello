// import type { UUID } from "node:crypto";
// import { DataTypes, Model } from "sequelize";
// import type { CreationOptional, ForeignKey, InferAttributes, InferCreationAttributes } from "sequelize";
// import type { Users } from "../feature-modules/user/user.schemas.js";

// export class BaseSchemas extends Model<InferAttributes<BaseSchemas>, InferCreationAttributes<BaseSchemas>> {
//   declare id: CreationOptional<string>;
//   declare created_at: Date;
//   declare updated_at: Date;
//   declare created_by: ForeignKey<Users['id']>;
//   declare updated_by: ForeignKey<Users['id']>;
// }
// BaseSchemas.init({

//   id :{
//         type:DataTypes.UUID,
//         primaryKey:true,
//         defaultValue:()=>crypto.randomUUID()
//   },
//   created_at:{
//     type:DataTypes.DATE,
//     allowNull:false
//   },
//   created_by:{
//     type:DataTypes.UUID,
//     allowNull:false,
//     references:{
//       model:'users',
//       key:'id'
//     }
//   },
//   updated_at:{
//     type:DataTypes.DATE,
//     allowNull:false
//   },
//   updated_by:{
//     type:DataTypes.UUID,
//     allowNull:false,
//     references:{
//       model:'users',
//       key:'id'
//     }
//   }
  
// })
















// import type { UUID } from 'node:crypto';
// import { DataTypes, Model } from 'sequelize';


// export interface comman  {
//   id: string;
//   createdAt: Date;
//   updatedAt: Date;
//   createdBy: UUID;
//   updatedBy :UUID;
// }


// export const baseSchemaAttributes = {
//   id: {
//     type: DataTypes.UUID,
//     defaultValue: DataTypes.UUIDV4,
//     primaryKey: true,
//     allowNull: false,
//   },
//   createdAt: {
//     type : DataTypes.DATE,
//     allowNull: false,
//   },
//   updatedAt: {
//     type :DataTypes.DATE,
//     allowNull: false,
//   },
//    createdBy:{
//     type : DataTypes.UUID,
//     allowNull:true

//    },
//   updatedBy :{
//      type : DataTypes.UUID,
//     allowNull:true
    
//   }
// }
