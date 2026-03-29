import express from 'express'
import { readFile, writeFile, access } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod/v4'
import { nanoid } from 'nanoid'

const __dirname = dirname(fileURLToPath(import.meta.url))
const TODOS_FILE = join(__dirname, 'todos.json')
const PORT = 3001

const app = express()
app.use(express.json())

// Zod schemas
const CreateTodoSchema = z.object({
  title: z.string().min(1).max(200),
})

const UpdateTodoSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  completed: z.boolean().optional(),
})

// File helpers
const readTodos = async () => {
  try {
    await access(TODOS_FILE)
    const data = await readFile(TODOS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    await writeTodos([])
    return []
  }
}

const writeTodos = async (todos) => {
  await writeFile(TODOS_FILE, JSON.stringify(todos, null, 2), 'utf-8')
}

// Routes
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await readTodos()
    res.json(todos)
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todos' })
  }
})

app.post('/api/todos', async (req, res) => {
  try {
    const result = CreateTodoSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues })
    }
    const todos = await readTodos()
    const now = new Date().toISOString()
    const todo = {
      id: nanoid(),
      ...result.data,
      completed: false,
      createdAt: now,
      updatedAt: now,
    }
    todos.push(todo)
    await writeTodos(todos)
    res.status(201).json(todo)
  } catch (err) {
    res.status(500).json({ error: 'Failed to create todo' })
  }
})

app.patch('/api/todos/:id', async (req, res) => {
  try {
    const result = UpdateTodoSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues })
    }
    const todos = await readTodos()
    const index = todos.findIndex((t) => t.id === req.params.id)
    if (index === -1) {
      return res.status(404).json({ error: 'Todo not found' })
    }
    todos[index] = {
      ...todos[index],
      ...result.data,
      updatedAt: new Date().toISOString(),
    }
    await writeTodos(todos)
    res.json(todos[index])
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' })
  }
})

app.delete('/api/todos/completed', async (req, res) => {
  try {
    const todos = await readTodos()
    const remaining = todos.filter((t) => !t.completed)
    await writeTodos(remaining)
    res.json({ deleted: todos.length - remaining.length })
  } catch (err) {
    res.status(500).json({ error: 'Failed to clear completed' })
  }
})

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const todos = await readTodos()
    const index = todos.findIndex((t) => t.id === req.params.id)
    if (index === -1) {
      return res.status(404).json({ error: 'Todo not found' })
    }
    const [deleted] = todos.splice(index, 1)
    await writeTodos(todos)
    res.json(deleted)
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete todo' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
