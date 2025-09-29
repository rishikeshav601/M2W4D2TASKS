const express = require("express") ;

const { getAbout, getSearch, postWelcome, postAdd, postMul, postTodo, getTodo, putTodo, deleteTodo, getHealth } = require("../controllers/controller");

const routes = express.Router() ;

routes.get('/about' , getAbout) ;

routes.get('/search' , getSearch) ;

routes.post('/welcome' , postWelcome);

routes.post('/add' , postAdd);

routes.post('/multiply' , postMul);

routes.post('/todos' , postTodo);

routes.get('/todos' , getTodo) ;

routes.put('/todos/:id' , putTodo) ;

routes.delete('/todos/:id' , deleteTodo) ;

routes.get('/health' , getHealth) ;

module.exports = routes ;