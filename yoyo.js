#!/usr/bin/env node
//todo cli javascript project 3
const { Command } = require('commander');//for cli commands
const fs = require('fs');
const chalk = require('chalk');//for color text
const readline = require('readline');

const program = new Command();
const FILE = 'StorageTodos.json';
const SESSION_FILE = 'session.json';

function readTodosFile() {
    if (fs.existsSync(FILE)) {
        const data = fs.readFileSync(FILE, 'utf-8');

        if (data.length === 0) {
            return {};
        }
        return JSON.parse(data);
    }

    return {};
}

function writeTodosFile(data) 
{
    fs.writeFileSync(FILE, JSON.stringify(data,null,2));
}

function getCurrentUser() 
{
    if (!fs.existsSync(SESSION_FILE)) {
        console.log(chalk.red('Login first. Use login command to login'));
        return null;
    }

    const session = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf-8'));
    return session.currentUser;
}

function loginUser(username) {
    if (!username) {
        console.log(chalk.red('Use: login <username>'));
        return;
    }

    fs.writeFileSync(SESSION_FILE, JSON.stringify({ currentUser: username }, null, 2));
    const data = readTodosFile();
    if (!data[username]) {
        data[username] = [];
    }

    writeTodosFile(data);
    console.log(chalk.blue(`logged in as ${username}`));
}

function addTask(task, status, category)
 {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    if (!task) {
        console.log(chalk.red('Use: add <task> [status] [category]'));
        return;
    }
    if (!status) {
        status = 'pending';
    }
    if (!category) {
        category = 'general';
    }
    const data = readTodosFile();
    if (!data[currentUser]) {
        data[currentUser] = [];
    }
    const obj = {
        task: task  ,
        status: status,
        category: category
    };
    data[currentUser].push(obj);
    writeTodosFile(data);
    console.log(chalk.green('task is added !'));
}

function showAllTasks() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    const data = readTodosFile();
    const todos = data[currentUser] || [];

    if (todos.length ===0) 
        {
        console.log(chalk.yellow('add todos first'));
    } 
    else 
        {
        console.log(chalk.bold(`Todos for ${currentUser}`));

        for (let i = 0; i < todos.length; i++) {
            const category = todos[i].category || 'general';
            console.log(`${i+1}. Task: ${chalk.green(todos[i].task)}, Status: ${chalk.blueBright(todos[i].status)}, Category: ${chalk.yellow(category)}`);
        }
    }
}

function editTask(index, newTask) 
{
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const data = readTodosFile();
    const todos = data[currentUser] || [];
    const idx = parseInt(index) - 1;

    if (idx < 0 || idx >= todos.length || isNaN(idx)) {
        console.log(chalk.red('Invalid todo index'));
        return;
    }

    if (!newTask) {
        console.log(chalk.red('Use: edit <index> <new task>'));
        return;
    }

    todos[idx].task = newTask;
    writeTodosFile(data);

    console.log(chalk.green('task edited !'));
}
function deleteTask(index) 
{
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const data = readTodosFile();
    const todos = data[currentUser] || [];
    const idx = parseInt(index) - 1;

    if (idx < 0 || idx >= todos.length || isNaN(idx)) {
        console.log(chalk.red('Invalid todo index'));
        return;
    }

    todos.splice(idx, 1);
    writeTodosFile(data);

    console.log(chalk.green('task deleted !'));
}

function markTaskDone(index) 
{
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const data = readTodosFile();
    const todos = data[currentUser] || [];
    const idx = parseInt(index) - 1;

    if (idx < 0 || idx >= todos.length || isNaN(idx)) {
        console.log(chalk.red('Invalid todo index'));
        return;
    }

    todos[idx].status = 'done';
    writeTodosFile(data);

    console.log(chalk.green('task marked as done !'));
}

function deleteAllTasks() 
{
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const data = readTodosFile();
    data[currentUser] = [];
    writeTodosFile(data);

    console.log(chalk.green('All tasks deleted!'));
}

function logoutUser() 
{
    if (fs.existsSync(SESSION_FILE)) {
        fs.unlinkSync(SESSION_FILE);
        console.log(chalk.green('Logged out successfully.'));
    } else {
        console.log(chalk.yellow('No user is currently logged in.'));
    }
}

function showCurrentUser() 
{
    const currentUser = getCurrentUser();

    if (currentUser) {
        console.log(chalk.blue(`logged in as ${currentUser}`));
    }
}

function showShellHelp() {
    console.log(chalk.bold('\nCommands you can use inside yoyo shell:'));
    console.log('login <username>');
    console.log('add <task> [status] [category]');
    console.log('list');
    console.log('done <index>');
    console.log('edit <index> <new task>');
    console.log('delete <index>');
    console.log('clear');
    console.log('whoami');
    console.log('logout');
    console.log('help');
    console.log('exit\n');
}

function runShellCommand(input) 
{
    const parts = input.split(' ');
    const command = parts[0];

    if (command === 'login') {
        loginUser(parts[1]);
    } else if (command === 'add') {
        const status = parts[parts.length - 2];
        const category = parts[parts.length - 1];
        const statuses = ['pending', 'done', 'progress'];

        if (statuses.includes(status)) {
            const task = parts.slice(1, parts.length - 2).join(' ');
            addTask(task, status, category);
        } else {
            const task = parts.slice(1).join(' ');
            addTask(task, 'pending', 'general');
        }
    }
     else if (command === 'list' || command === 'showall') {
        showAllTasks();
    }
     else if (command === 'done') {
        markTaskDone(parts[1]);
    } 
    else if (command === 'edit') {
        const newTask = parts.slice(2).join(' ');
        editTask(parts[1], newTask);
    }
     else if (command === 'delete') {
        deleteTask(parts[1]);
    }
    else if (command === 'clear' || command === 'deleteall') {
        deleteAllTasks();
    } 
    else if (command === 'logout') {
        logoutUser();
    } 
    else if (command === 'whoami') {
        showCurrentUser();
    }
     else if (command === 'help') {
        showShellHelp();
    }
     else {
        console.log(chalk.red('Unknown command. Type help to see commands'));
    }
}

function startShell() {
    console.log(chalk.green('Yoyo Todo CLI interactive mode'));
    console.log(chalk.yellow('Type help to see commands. Type exit to quit.'));

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'yoyo> '
    });

    rl.prompt();

    rl.on('line', function (line) {
      const input = line.trim();
        if (input === 'exit' || input === 'quit') {
            rl.close();
            return;
        }
        if (input.length >0) {
            runShellCommand(input);
        }
        rl.prompt();
    });

    rl.on('close', function () {
        console.log(chalk.yellow('bye'));
    });
}

program
    .name('yoyo')
    .description('CLI to do file based tasks')
    .version('0.8.0');

program.command('login')
    .argument('<username>', 'Username to login')
    .action(function (username) {
        loginUser(username);
    });

program.command('add')
    .description('Add a todo task')
    .argument('<task>', 'task to add')
    .argument('[status]', 'task status')
    .argument('[category]', 'task category')
    .action(function (task, status, category) {
        addTask(task, status, category);
    });

program.command('showall')
    .alias('list')
    .description('show all todos')
    .action(function () {
        showAllTasks();
    });

program.command('edit')
    .description('edit one todo task')
    .argument('<index>', 'todo index')
    .argument('<task>', 'new task')
    .action(function (index, task) {
        editTask(index, task);
    });
program.command('delete')
    .description('delete one todo')
    .argument('<index>', 'todo index')
    .action(function (index) {
        deleteTask(index);
    });

program.command('done')
    .description('mark todo as done')
    .argument('<index>', 'todo index')
    .action(function (index) {
        markTaskDone(index);
    });

program.command('deleteall')
    .alias('clear')
    .description('delete all todos')
    .action(function () {
        deleteAllTasks();
    });

program.command('logout')
    .description('Logout the current user')
    .action(function () {
        logoutUser();
    });

program.command('whoami')
    .description('show current user')
    .action(function () {
        showCurrentUser();
    });

program.command('shell')
    .description('start interactive mode')
    .action(function () {
        startShell();
    });

if (process.argv.length === 2) {
    startShell();
} else {
    program.parse();
}
