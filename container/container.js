import Dao from "../Dao/Dao.js";
import Service from "../services/Service.js";
import Controller from "../controller/Controller.js";
import Middleware from "../middleware/middleware.js";

const dao = new Dao();
const middleware = new Middleware();
const service = new Service(dao, middleware);
const controller = new Controller(service);

export default controller;
