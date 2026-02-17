import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardPage } from "@/components/dashboard-page"
import { ProductsPage } from "@/components/products-page"
import { OrdersPage } from "@/components/orders-page"
import { CustomersPage } from "@/components/customers-page"
import { SettingsPage } from "@/components/settings-page"

function App() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const renderPage = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardPage />
      case "products":
        return <ProductsPage />
      case "orders":
        return <OrdersPage />
      case "customers":
        return <CustomersPage />
      case "settings":
        return <SettingsPage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderPage()}
    </DashboardLayout>
  )
}

export default App
