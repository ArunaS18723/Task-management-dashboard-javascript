const today = new Date();
const dateAfter = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const initialTasks = [
  {
    id: 1,
    title: "Design homepage",
    description: "Create the responsive homepage layout and review the design.",
    status: "Todo",
    priority: "High",
    dueDate: dateAfter(2),
  },
  {
    id: 2,
    title: "Integrate customer API",
    description: "Connect the customer listing screen to the REST API.",
    status: "In Progress",
    priority: "Medium",
    dueDate: dateAfter(4),
  },
  {
    id: 3,
    title: "Build login page",
    description: "Complete the login form validation and UI.",
    status: "Completed",
    priority: "Low",
    dueDate: dateAfter(-1),
  },
  {
    id: 4,
    title: "Prepare dashboard UI",
    description: "Create reusable cards and dashboard widgets.",
    status: "In Progress",
    priority: "High",
    dueDate: dateAfter(5),
  },
  {
    id: 5,
    title: "Test mobile layout",
    description: "Check the application on mobile and tablet screen sizes.",
    status: "Todo",
    priority: "Medium",
    dueDate: dateAfter(7),
  },
];