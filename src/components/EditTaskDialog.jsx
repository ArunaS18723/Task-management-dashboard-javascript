import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";

const getFormFromTask = (task) => ({
  title: task?.title || "",
  description: task?.description || "",
  priority: task?.priority || "Medium",
  status: task?.status || "Todo",
  dueDate: task?.dueDate || "",
});

export default function EditTaskDialog({ task, onClose, onSave }) {
  const [form, setForm] = useState(getFormFromTask(null));

  useEffect(() => {
    if (task) setForm(getFormFromTask(task));
  }, [task]);

  const updateField = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!task || !form.title.trim() || !form.dueDate) return;
    onSave({ ...task, ...form, title: form.title.trim() });
    onClose();
  };

  return (
    <Dialog open={Boolean(task)} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>Edit Task</DialogTitle>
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
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!form.title.trim() || !form.dueDate}>
            Save changes
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}