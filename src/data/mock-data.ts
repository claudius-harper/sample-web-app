// TechCore Components - Mock Data

export interface Product {
  id: string
  name: string
  category: string
  sku: string
  price: number
  stock: number
  status: "in_stock" | "low_stock" | "out_of_stock"
  description: string
}

export interface Order {
  id: string
  customer: string
  email: string
  items: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered"
  date: string
}

export interface Customer {
  id: string
  name: string
  email: string
  company: string
  orders: number
  totalSpent: number
  lastOrder: string
  avatar: string
}

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  revenueChange: number
  ordersChange: number
  customersChange: number
}

export const dashboardStats: DashboardStats = {
  totalRevenue: 847250,
  totalOrders: 1284,
  totalCustomers: 892,
  totalProducts: 347,
  revenueChange: 12.5,
  ordersChange: 8.2,
  customersChange: 15.3,
}

export const products: Product[] = [
  {
    id: "1",
    name: "Intel Core i9-14900K Processor",
    category: "CPUs",
    sku: "CPU-INT-14900K",
    price: 589.99,
    stock: 45,
    status: "in_stock",
    description: "24-core, 32-thread desktop processor, up to 6.0 GHz",
  },
  {
    id: "2",
    name: "AMD Ryzen 9 7950X3D",
    category: "CPUs",
    sku: "CPU-AMD-7950X3D",
    price: 699.99,
    stock: 32,
    status: "in_stock",
    description: "16-core, 32-thread with 3D V-Cache technology",
  },
  {
    id: "3",
    name: "NVIDIA RTX 4090 Founders Edition",
    category: "GPUs",
    sku: "GPU-NV-4090FE",
    price: 1599.99,
    stock: 8,
    status: "low_stock",
    description: "24GB GDDR6X, Ray Tracing, DLSS 3",
  },
  {
    id: "4",
    name: "AMD Radeon RX 7900 XTX",
    category: "GPUs",
    sku: "GPU-AMD-7900XTX",
    price: 949.99,
    stock: 23,
    status: "in_stock",
    description: "24GB GDDR6, FSR 3.0 ready",
  },
  {
    id: "5",
    name: "Samsung 990 Pro 2TB NVMe SSD",
    category: "Storage",
    sku: "SSD-SAM-990P2T",
    price: 179.99,
    stock: 156,
    status: "in_stock",
    description: "7450MB/s read, PCIe 4.0 x4",
  },
  {
    id: "6",
    name: "WD Black SN850X 4TB",
    category: "Storage",
    sku: "SSD-WD-SN850X4T",
    price: 349.99,
    stock: 67,
    status: "in_stock",
    description: "7300MB/s read, Game Mode 2.0",
  },
  {
    id: "7",
    name: "Corsair Vengeance DDR5 64GB Kit",
    category: "Memory",
    sku: "MEM-COR-VEN64G",
    price: 229.99,
    stock: 89,
    status: "in_stock",
    description: "DDR5-6000, CL36, 2x32GB",
  },
  {
    id: "8",
    name: "G.Skill Trident Z5 RGB 32GB Kit",
    category: "Memory",
    sku: "MEM-GSK-TZ532G",
    price: 159.99,
    stock: 0,
    status: "out_of_stock",
    description: "DDR5-6400, CL32, 2x16GB, RGB",
  },
  {
    id: "9",
    name: "ASUS ROG Maximus Z790 Hero",
    category: "Motherboards",
    sku: "MB-ASU-Z790HERO",
    price: 629.99,
    stock: 12,
    status: "in_stock",
    description: "Intel Z790, DDR5, WiFi 7",
  },
  {
    id: "10",
    name: "MSI MEG X670E ACE",
    category: "Motherboards",
    sku: "MB-MSI-X670EACE",
    price: 699.99,
    stock: 5,
    status: "low_stock",
    description: "AMD X670E, DDR5, 10GbE LAN",
  },
  {
    id: "11",
    name: "Corsair RM1000x PSU",
    category: "Power Supplies",
    sku: "PSU-COR-RM1000X",
    price: 189.99,
    stock: 78,
    status: "in_stock",
    description: "1000W, 80+ Gold, Fully Modular",
  },
  {
    id: "12",
    name: "Seasonic Prime TX-850",
    category: "Power Supplies",
    sku: "PSU-SEA-TX850",
    price: 249.99,
    stock: 34,
    status: "in_stock",
    description: "850W, 80+ Titanium, Fanless mode",
  },
]

export const orders: Order[] = [
  {
    id: "ORD-2026-001847",
    customer: "Michael Chen",
    email: "mchen@techsolutions.io",
    items: 3,
    total: 2479.97,
    status: "delivered",
    date: "2026-02-16",
  },
  {
    id: "ORD-2026-001846",
    customer: "Sarah Williams",
    email: "swilliams@dataplex.com",
    items: 5,
    total: 1849.95,
    status: "shipped",
    date: "2026-02-15",
  },
  {
    id: "ORD-2026-001845",
    customer: "James Rodriguez",
    email: "jrodriguez@cloudnine.net",
    items: 2,
    total: 829.98,
    status: "processing",
    date: "2026-02-15",
  },
  {
    id: "ORD-2026-001844",
    customer: "Emily Watson",
    email: "ewatson@innovatech.com",
    items: 1,
    total: 1599.99,
    status: "pending",
    date: "2026-02-14",
  },
  {
    id: "ORD-2026-001843",
    customer: "David Park",
    email: "dpark@nexgen.io",
    items: 4,
    total: 1239.96,
    status: "delivered",
    date: "2026-02-14",
  },
  {
    id: "ORD-2026-001842",
    customer: "Lisa Thompson",
    email: "lthompson@quantumsystems.com",
    items: 2,
    total: 699.98,
    status: "shipped",
    date: "2026-02-13",
  },
  {
    id: "ORD-2026-001841",
    customer: "Robert Kim",
    email: "rkim@byteforge.net",
    items: 6,
    total: 3249.94,
    status: "delivered",
    date: "2026-02-13",
  },
  {
    id: "ORD-2026-001840",
    customer: "Amanda Foster",
    email: "afoster@techstream.io",
    items: 3,
    total: 989.97,
    status: "processing",
    date: "2026-02-12",
  },
]

export const customers: Customer[] = [
  {
    id: "1",
    name: "Quantum Systems Inc.",
    email: "procurement@quantumsystems.com",
    company: "Quantum Systems Inc.",
    orders: 47,
    totalSpent: 89450.0,
    lastOrder: "2026-02-14",
    avatar: "QS",
  },
  {
    id: "2",
    name: "DataPlex Solutions",
    email: "orders@dataplex.com",
    company: "DataPlex Solutions",
    orders: 35,
    totalSpent: 67200.0,
    lastOrder: "2026-02-15",
    avatar: "DP",
  },
  {
    id: "3",
    name: "CloudNine Networks",
    email: "it@cloudnine.net",
    company: "CloudNine Networks",
    orders: 28,
    totalSpent: 52100.0,
    lastOrder: "2026-02-15",
    avatar: "CN",
  },
  {
    id: "4",
    name: "Innovatech Labs",
    email: "purchasing@innovatech.com",
    company: "Innovatech Labs",
    orders: 23,
    totalSpent: 43800.0,
    lastOrder: "2026-02-14",
    avatar: "IL",
  },
  {
    id: "5",
    name: "NexGen Technologies",
    email: "admin@nexgen.io",
    company: "NexGen Technologies",
    orders: 19,
    totalSpent: 35600.0,
    lastOrder: "2026-02-14",
    avatar: "NG",
  },
  {
    id: "6",
    name: "ByteForge Systems",
    email: "orders@byteforge.net",
    company: "ByteForge Systems",
    orders: 15,
    totalSpent: 28400.0,
    lastOrder: "2026-02-13",
    avatar: "BF",
  },
  {
    id: "7",
    name: "TechStream Analytics",
    email: "it@techstream.io",
    company: "TechStream Analytics",
    orders: 12,
    totalSpent: 22100.0,
    lastOrder: "2026-02-12",
    avatar: "TS",
  },
  {
    id: "8",
    name: "Apex Computing",
    email: "sales@apexcomputing.com",
    company: "Apex Computing",
    orders: 10,
    totalSpent: 18750.0,
    lastOrder: "2026-02-11",
    avatar: "AC",
  },
]

export const recentActivity = [
  { action: "New order placed", details: "ORD-2026-001847 by Quantum Systems", time: "2 min ago" },
  { action: "Stock alert", details: "RTX 4090 running low (8 units)", time: "15 min ago" },
  { action: "Order shipped", details: "ORD-2026-001842 to CloudNine Networks", time: "1 hour ago" },
  { action: "New customer", details: "Apex Computing registered", time: "2 hours ago" },
  { action: "Payment received", details: "$3,249.94 from ByteForge Systems", time: "3 hours ago" },
]

export const salesByCategory = [
  { category: "GPUs", sales: 245000, percentage: 29 },
  { category: "CPUs", sales: 198000, percentage: 23 },
  { category: "Storage", sales: 156000, percentage: 18 },
  { category: "Memory", sales: 134000, percentage: 16 },
  { category: "Motherboards", sales: 78000, percentage: 9 },
  { category: "Power Supplies", sales: 36250, percentage: 5 },
]
