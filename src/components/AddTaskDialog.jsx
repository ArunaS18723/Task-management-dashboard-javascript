import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Todo",
  dueDate: "",
};

export default function AddTaskDialog({ open, onClose, onAddTask }) {
  const [form, setForm] = useState(emptyForm);

  const updateField = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const handleClose = () => {
    setForm(emptyForm);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.dueDate) return;

    onAddTask({
      ...form,
      title: form.title.trim(),
      id: Date.now(),
      createdAt: new Date().toISOString(),
    });
    setForm(emptyForm);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>Add New Task</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            required
            label="Task title"
            margin="normal"
            value={form.title}
            onChange={updateField("title")}
          />
          <TextField
            fullWidth
            label="Description"
            margin="normal"
            multiline
            rows={3}
            value={form.description}
            onChange={updateField("description")}
          />
          <TextField
            select
            fullWidth
            label="Priority"
            margin="normal"
            value={form.priority}
            onChange={updateField("priority")}
          >
            {["Low", "Medium", "High"].map((value) => (
              <MenuItem key={value} value={value}>{value}</MenuItem>
            ))}
          </TextField>
          <TextField
            select
            fullWidth
            label="Status"
            margin="normal"
            value={form.status}
            onChange={updateField("status")}
          >
            {["Todo", "In Progress", "Completed"].map((value) => (
              <MenuItem key={value} value={value}>{value}</MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            required
            type="date"
            label="Due date"
            margin="normal"
            slotProps={{ inputLabel: { shrink: true } }}
            value={form.dueDate}
            onChange={updateField("dueDate")}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!form.title.trim() || !form.dueDate}>
            Create task
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}