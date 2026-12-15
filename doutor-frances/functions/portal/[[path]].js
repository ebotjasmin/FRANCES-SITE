import {handle} from "../../lib/handler.js";
export function onRequest({request,env}) { return handle(request,env); }
