export const TenantResponses:Record<'TENANT_CREATED'|'TENANT_ARCHIVED'|'TENANT_UNARCHIVED'|'TENANT_UPDATED'|'TENANT_UPDATION_FAILED'|'TENANT_NOT_FOUND', {statusCode:number,messege:string}> = {
  'TENANT_CREATED':{
    statusCode:200,
    messege:'USER CREATED'
  },
  'TENANT_ARCHIVED':{
    statusCode:200,
    messege:'TENANT ARCHIVED'
  },
  'TENANT_UNARCHIVED':{
    statusCode:200,
    messege:'TENANT UNARCHIVED'
  },
 'TENANT_UPDATED':{
  statusCode:200,
  messege:'TENANT UPDATED'
 },
  'TENANT_UPDATION_FAILED':{
    statusCode:200,
    messege:'TENANT UPDATION FAILED '
  },
  'TENANT_NOT_FOUND':{
    statusCode:404,
    messege:'TENANT NOT FOUND '
  }
}

