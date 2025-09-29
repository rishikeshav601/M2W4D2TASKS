let todos = [];

//task1
const getAbout = (req,res) =>{
    res.json({ "company": "Web Plus Academy", "service": "Backend Training" })
} ;

//task2
const getSearch = (req,res) => {
    const keyword = req.query.q ;
    res.json( { "result": "You searched for keyword" }) ;
} ;

//task3
const postWelcome = (req,res) => {
    const {username} = req.body;
    res.send(`welcome,${username}`);
};

//task4
const postAdd = (req,res) => {
    const {a,b} = req.body;
    res.json({sum:a+b});
};

//task5
const postMul = (req,res) => {
    const {a,b} = req.body;
    res.json({product: a*b});
};

//task6
const postTodo = (req,res) => {
    const {id, task, status} = req.body ;
    const newTodo = {id, task, status};
    todos.push(newTodo) ;
    res.json(newTodo);
}

//task7
const getTodo = (req,res) => {
    res.json(todos);
}

//task8
const putTodo = (req,res) => {
    const {id} = req.params;
    const {status} = req.body ;
    let todo = todos.find((t) => t.id == id);

    if(todo){
        todo.status = status ;
        res.json(todo);
    } else{
        res.status(404).json({message:"Tasknotfound!"});
    }
} ;

//task9
const deleteTodo = (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex((t) => t.id == id);

  if (index !== -1) {
    todos.splice(index, 1);
    res.json({ message: "Task deleted successfully" });
  } else {
    res.status(404).json({ message: "Task not found" });
  }
};

//task10
const getHealth = (req,res) => {
    res.json({ status: "ok", uptime: `${process.uptime().toFixed(0)} seconds` });
}

module.exports = {getAbout , getSearch , postWelcome , postAdd , postMul , postTodo , getTodo , putTodo , deleteTodo ,getHealth};