import { Domains } from "./domain.schemas.js"
import type { Domain } from "./doman.types.js"

const create = async (domain :Omit<Domain,"id">)=> await Domains.create(domain);

export default {create};
