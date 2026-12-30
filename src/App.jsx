import { useEffect, useMemo, useState } from "react";
import { Box, Button, Container, Grid, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import PlaylistAddCheckRoundedIcon from "@mui/icons-material/PlaylistAddCheckRounded";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import AddTaskDialog from "./components/AddTaskDialog";
import EditTaskDialog from "./components/EditTaskDialog";
import { initialTasks } from "./data/initialTasks";

const STORAGE_KEY = "taskflow-javascript-tasks";

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const totalTasks = tasks.length;
  const todoTasks = tasks.filter((task) => task.status === "Todo").length;
  const progressTasks = tasks.filter((task) => task.status === "In Progress").length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;

  const visibleTasks = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(normalizedSearch) ||
        (task.description || "").toLowerCase().includes(normalizedSearch);

      const matchesSidebar =
        selectedMenu === "In Progress"
          ? task.status === "In Progress"
          : selectedMenu === "Completed"
            ? task.status === "Completed"
            : true;

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      return matchesSearch && matchesSidebar && matchesStatus;
    });
  }, [tasks, searchTerm, selectedMenu, statusFilter]);

  const handleAddTask = (newTask) => {
    setTasks((previousTasks) => [newTask, ...previousTasks]);
  };

  const handleSaveTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => task.id === updatedTask.id ? updatedTask : task)
    );
  };

  const handleDeleteTask = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (confirmed) {
      setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar selectedMenu={selectedMenu} onMenuChange={(menu) => {
        setSelectedMenu(menu);
        setStatusFilter("All");
      }} />

      <Box component="main" sx={{ flex: 1, minWidth: 0, py: { xs: 2, sm: 3 }, px: { xs: 1.5, sm: 3 } }}>
        <Container maxWidth="xl" disableGutters>
          <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: { xs: "stretch", sm: "center" }, flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 3 }}>
            <Box>
              <Typography variant="h6" fontWeight={800}>
                {selectedMenu === "Dashboard" ? "Overview" : selectedMenu}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage and track your work in one place.
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() => setOpenDialog(true)}
              sx={{ alignSelf: { xs: "flex-start", sm: "auto" }, px: 2.5, py: 1.1 }}
            >
              Add New Task
            </Button>
          </Box>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard label="Total Tasks" value={totalTasks} helperText="All tasks in your workspace" icon={<AssignmentRoundedIcon />} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard label="To Do" value={todoTasks} helperText="Waiting to get started" icon={<PlaylistAddCheckRoundedIcon />} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard label="In Progress" value={progressTasks} helperText="Currently being worked on" icon={<PendingActionsRoundedIcon />} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <StatCard label="Completed" value={completedTasks} helperText="Successfully finished" icon={<TaskAltRoundedIcon />} />
            </Grid>
          </Grid>

          <TaskFilters statusFilter={statusFilter} onStatusChange={setStatusFilter} />
          <TaskList
            tasks={visibleTasks}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            onAddTask={() => setOpenDialog(true)}
          />
        </Container>
      </Box>

      <AddTaskDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onAddTask={handleAddTask}
      />
      <EditTaskDialog
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveTask}
      />
    </Box>
  );
}