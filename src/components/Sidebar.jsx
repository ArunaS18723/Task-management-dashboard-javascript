import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";

const menuItems = [
  { name: "Dashboard", icon: <DashboardRoundedIcon /> },
  { name: "My Tasks", icon: <AssignmentRoundedIcon /> },
  { name: "In Progress", icon: <PendingActionsRoundedIcon /> },
  { name: "Completed", icon: <TaskAltRoundedIcon /> },
];

export default function Sidebar({ selectedMenu, onMenuChange }) {
  return (
    <Box
      component="aside"
      sx={{
        width: { xs: 68, sm: 76, md: 248 },
        flexShrink: 0,
        minHeight: "100vh",
        bgcolor: "background.paper",
        borderRight: "1px solid #e9ecf3",
        px: { xs: 1, md: 2 },
        py: 3,
      }}
    >
      <Typography
        variant="h5"
        fontWeight={800}
        color="primary"
        sx={{ textAlign: { xs: "center", md: "left" }, px: { md: 1 } }}
      >
        <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>
          TaskFlow
        </Box>
        <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>
          T
        </Box>
      </Typography>

      <Typography
        variant="overline"
        color="text.secondary"
        sx={{ display: { xs: "none", md: "block" }, mt: 5, px: 1, letterSpacing: 1.2 }}
      >
        Workspace
      </Typography>

      <List sx={{ mt: { xs: 3, md: 1 } }}>
        {menuItems.map((item) => (
          <Tooltip key={item.name} title={item.name} placement="right" arrow>
            <ListItemButton
              selected={selectedMenu === item.name}
              onClick={() => onMenuChange(item.name)}
              aria-label={item.name}
              sx={{
                minHeight: 46,
                borderRadius: 2,
                mb: 0.75,
                justifyContent: { xs: "center", md: "flex-start" },
                px: { xs: 1, md: 1.5 },
                "&.Mui-selected": {
                  bgcolor: "#eeecff",
                  color: "primary.main",
                  "&:hover": { bgcolor: "#e8e5ff" },
                  "& .MuiListItemIcon-root": { color: "primary.main" },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: { xs: 0, md: 40 },
                  justifyContent: "center",
                  color: "text.secondary",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.name}
                sx={{ display: { xs: "none", md: "block" } }}
              />
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Box>
  );
}