const {clearCookie,COOKIE,json}=require("../_lib/auth");
module.exports=(req,res)=>{if(req.method!=="POST")return json(res,405,{error:"Method not allowed"});clearCookie(res,req,COOKIE);return json(res,200,{ok:true});};
