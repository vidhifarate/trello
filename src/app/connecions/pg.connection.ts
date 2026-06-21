
import { Sequelize } from "sequelize";
import { env } from "../../validate.env.js";


export const sequelize=new Sequelize(
  env.DB_NAME,
  env.DB_USERNAME,
  env.DB_PASSWORD,
  {
    dialect:"postgres"
  }
);

// import('../feature-modules/subscription/subscription.schemas.js');
// import('../feature-modules/tenant/tenant.schemas.js');
// import ('../feature-modules/role/roles.schemas.js');
// import ('../feature-modules/user/user.schemas.js')
export const connectToPG=async()=>{
  try{
    await sequelize.authenticate();
    console.log("connected to DB ");
  
    import ('../feature-modules/role/roles.schemas.js')
    // await sequelize.sync({alter:true});
  
  
  }catch(e){
    console.log("error: ",e);

  }
}