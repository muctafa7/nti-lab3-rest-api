import Todo from "../models/Todo.js";

const failStatus = (error) => (error.name === "CastError" ? 400 : 500);

export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getTodos = async (req, res) => {
  try {
    const { status, limit, skip } = req.query;
    const filter = status ? { status } : {};

    const todos = await Todo.find(filter)
      .limit(Number(limit) || 0)
      .skip(Number(skip) || 0);

    res.json(todos);
  } catch (error) {
    res.status(failStatus(error)).json({ message: error.message });
  }
};

export const getTodosByUser = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.params.userId });
    res.json(todos);
  } catch (error) {
    res.status(failStatus(error)).json({ message: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(failStatus(error)).json({ message: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(failStatus(error)).json({ message: error.message });
  }
};
