import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

const priorityColors = {
  High: { color: "error", label: "High" },
  Medium: { color: "warning", label: "Medium" },
  Low: { color: "success", label: "Low" },
};

const statusColors = {
  Todo: "default",
  "In Progress": "info",
  Completed: "success",
};

export default function TaskList({ tasks, onEdit, onDelete, onAddTask }) {
  return (
    <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, border: "1px solid #e9ecf3", borderRadius: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5, gap: 1 }}>
        <Box>
          <Typography variant="h6" fontWeight={800}>Tasks</Typography>
          <Typography variant="body2" color="text.secondary">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} found
          </Typography>
        </Box>
      </Box>

      {tasks.length === 0 ? (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <AssignmentOutlinedIcon sx={{ fontSize: 42, color: "text.disabled", mb: 1 }} />
          <Typography fontWeight={700}>No tasks found</Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5, mb: 2 }}>
            Try changing your search or filter, or create a new task.
          </Typography>
          <Button variant="outlined" onClick={onAddTask}>Create a task</Button>
        </Box>
      ) : (
        <Stack spacing={1.5}>
          {tasks.map((task) => (
            <Box
              key={task.id}
              sx={{
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
                p: 2,
                border: "1px solid #edf0f5",
                borderRadius: 2,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography fontWeight={700} sx={{ overflowWrap: "anywhere" }}>
                  {task.title}
                </Typography>
                {task.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, overflowWrap: "anywhere" }}>
                    {task.description}
                  </Typography>
                )}
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 1.25 }}>
                  <Chip label={task.status} size="small" color={statusColors[task.status] || "default"} />
                  <Chip
                    label={`${task.priority} priority`}
                    size="small"
                    color={priorityColors[task.priority]?.color || "default"}
                    variant="outlined"
                  />
                  {task.dueDate && <Chip label={`Due ${task.dueDate}`} size="small" variant="outlined" />}
                </Stack>
              </Box>

              <Stack direction="row" sx={{ alignSelf: { xs: "flex-end", sm: "center" } }}>
                <IconButton aria-label={`Edit ${task.title}`} color="primary" onClick={() => onEdit(task)}>
                  <EditRoundedIcon />
                </IconButton>
                <IconButton aria-label={`Delete ${task.title}`} color="error" onClick={() => onDelete(task.id)}>
                  <DeleteOutlineRoundedIcon />
                </IconButton>
              </Stack>
            </Box>
          ))}
        </Stack>
      )}
    </Paper>
  );
}