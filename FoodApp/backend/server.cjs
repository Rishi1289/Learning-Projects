const jsonServer=require("json-server");
const auth=require("json-server-auth");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const path=require("path");
const server=jsonServer.create();
const router=jsonServer.router(path.join(__dirname,"..","db.json"));
const PORT=process.env.PORT||3001;
process.env.JWT_SECRET=process.env.JWT_SECRET||"foodapp-local-secret-change-before-deploy";
server.db=router.db;server.use(jsonServer.defaults({logger:false}));server.use(jsonServer.bodyParser);
const users=router.db.get("users");
if(!users.find({email:"admin@foodit.local"}).value())users.push({id:"admin-1",name:"FoodIt Admin",email:"admin@foodit.local",password:bcrypt.hashSync(process.env.ADMIN_PASSWORD||"Admin@12345",10),role:"admin"}).write();
// Ignore role supplied by clients; all public signups become customers.
server.use((req,res,next)=>{if(req.method==="POST"&&req.path==="/register"&&req.body)req.body.role="customer";next();});
function currentUser(req){const h=req.headers.authorization||"";if(!h.startsWith("Bearer "))return null;try{const p=jwt.verify(h.slice(7),process.env.JWT_SECRET);return users.find({id:String(p.sub??p.id)}).value()||null;}catch{return null;}}
server.get("/auth/me",(req,res)=>{const u=currentUser(req);if(!u)return res.status(401).json({message:"Invalid or expired token"});const{password,...safe}=u;res.json(safe);});
const managed=new Set(["restaurants","categories","dishes","variants"]);
server.use((req,res,next)=>{const resource=req.path.split("/").filter(Boolean)[0];if(!managed.has(resource)||["GET","HEAD","OPTIONS"].includes(req.method))return next();const u=currentUser(req);if(!u)return res.status(401).json({message:"Please login"});if(u.role!=="admin")return res.status(403).json({message:"Admin access required"});next();});
server.use((req,res,next)=>{if(req.path.startsWith("/users")&&!["GET","HEAD","OPTIONS"].includes(req.method)){const u=currentUser(req);if(!u||u.role!=="admin")return res.status(403).json({message:"Not allowed"});}next();});
server.use(auth);server.use(router);
server.listen(PORT,()=>console.log("FoodApp API listening on http://localhost:"+PORT+" | Demo admin: admin@foodit.local / "+(process.env.ADMIN_PASSWORD||"Admin@12345")));
