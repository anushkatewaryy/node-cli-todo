const { log } = require('console')
const fs = require('fs')


const path = require('path')
const filepath = path.join(__dirname, 'tasks.json')

const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filepath)
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    } catch (error) { //if file is empty or contains invalid JSON or ./tasks,json doesnt exist yet
        return []
    }
}
 
const saveTasks = (task) => {
    const dataJSON = JSON.stringify(task)
    fs.writeFileSync(filepath, dataJSON)

}

const listTask = () => {
    const tasks = loadTask()
    tasks.forEach((task, index)=> {
    console.log(`${index + 1} - ${task.task}`);
           
    });
}

const addTask = (taskText) => {
    if (!taskText) {
        console.log("Please provide a task.");
        return;
    }

    const tasks = loadTask();
    tasks.push({ task: taskText }); // Stored as an object with a `.task` property
    saveTasks(tasks);
    console.log("Task added!");
};
    

    


const command = process.argv[2]
const argument = process.argv[3]

if (command === "add") {
    addTask(argument)
} else if( command === "list") {
    listTask()
} else if (command === "remove") {
    removeTask(parseInt(argument))
} else {
    console.log("Command Not Found");
}