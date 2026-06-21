
import type { Payload } from "./utilities/authenticate.ts";

declare global {
  namespace Express {
    interface Request {
         user?: Payload;
    }
  }
}

export {};