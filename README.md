# Yoyo Todo CLI

Yoyo is a simple file-based todo app that runs in the terminal.

It supports multiple users, normal CLI commands, and interactive shell mode.

## Features

- Login and logout
- Multi-user todo lists
- Add tasks
- List tasks
- Edit tasks
- Delete one task
- Delete all tasks
- Mark tasks as done
- Add categories
- Interactive mode
- JSON file storage

## Install

Install dependencies:

```powershell
npm install
```

To use the `yoyo` command globally:

```powershell
npm link
```

## Basic Usage

Login as a user:

```powershell
yoyo login anukool
```

Add a task with status and category:

```powershell
yoyo add "buy milk" pending personal
```

List all tasks:

```powershell
yoyo list
```

Example output:

```txt
1. Task: buy milk, Status: pending, Category: personal
```

Mark a task as done:

```powershell
yoyo done 1
```

Edit a task:

```powershell
yoyo edit 1 "buy almond milk"
```

Delete a task:

```powershell
yoyo delete 1
```

Delete all tasks:

```powershell
yoyo clear
```

Logout:

```powershell
yoyo logout
```

## Interactive Mode

Run:

```powershell
yoyo
```

Then use commands inside the prompt:

```txt
yoyo> login anukool
yoyo> add buy milk pending personal
yoyo> list
yoyo> done 1
yoyo> edit 1 buy almond milk
yoyo> delete 1
yoyo> exit
```

You can also start interactive mode with:

```powershell
yoyo shell
```

## Commands

```txt
yoyo login <username>
yoyo add <task> [status] [category]
yoyo list
yoyo showall
yoyo edit <index> <task>
yoyo done <index>
yoyo delete <index>
yoyo clear
yoyo deleteall
yoyo whoami
yoyo logout
yoyo shell
```

## How Task Numbers Work

Run:

```powershell
yoyo list
```

The number before each task is the task index.

Example:

```txt
1. Task: buy milk, Status: pending, Category: personal
2. Task: study js, Status: pending, Category: learning
```

To delete the second task:

```powershell
yoyo delete 2
```

## How Data Is Stored

The app stores data in two JSON files:

```txt
StorageTodos.json
session.json
```

`StorageTodos.json` stores todos for each user.

`session.json` stores the currently logged-in user.

This is a learning project, so login is only a simple user switch. It does not use passwords.