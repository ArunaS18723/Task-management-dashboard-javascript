import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export default function TaskFilters({ statusFilter, onStatusChange }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
      <FormControl size="small" sx={{ minWidth: 170, bgcolor: "white" }}>
        <InputLabel id="status-filter-label">Filter status</InputLabel>
        <Select
          labelId="status-filter-label"
          value={statusFilter}
          label="Filter status"
          onChange={(event) => onStatusChange(event.target.value)}
        >
          {["All", "Todo", "In Progress", "Completed"].map((status) => (
            <MenuItem key={status} value={status}>{status}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}