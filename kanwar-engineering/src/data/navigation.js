export const navigation = [
  { label: "Home", path: "/" },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Services",
    path: "/services",
    dropdown: [
      { label: "Power System Studies", path: "/services/power-system-studies" },
      { label: "Electrical Engineering Design", path: "/services/electrical-engineering-design" },
      { label: "Substation Engineering", path: "/services/substation-engineering" },
      { label: "Protection & Control", path: "/services/protection-control" },
      { label: "Renewable Energy Integration", path: "/services/renewable-energy-integration" },
      { label: "Industrial Electrical Engineering", path: "/services/industrial-electrical-engineering" },
    ],
  },
  { label: "Industries", path: "/industries" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export const stats = [
  { id: 1, value: "150+", label: "Projects Delivered" },
  { id: 2, value: "20+", label: "Years of Experience" },
  { id: 3, value: "50+", label: "Industry Clients" },
  { id: 4, value: "12", label: "States Served" },
];
