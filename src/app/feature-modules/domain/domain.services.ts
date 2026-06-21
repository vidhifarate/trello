import domainRepo from "./domain.repo.js";
import { DomainResponses } from "./domains.responses.js";
import type { Domain } from "./doman.types.js";

const create = async(domain:Omit<Domain,"id">)=>{
  try{
    await domainRepo.create(domain);
    return DomainResponses.DOMAIN_ADDED;

  }catch(e){
    throw(e);
  }
}

export default{create}