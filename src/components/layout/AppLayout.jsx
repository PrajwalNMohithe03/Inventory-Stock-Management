import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Navbar } from './Navbar'

const portalRoutes = ['/admin', '/dealer', '/customer']

export const AppLayout = () => {
  const location = useLocation()
  const isPortalPage = portalRoutes.includes(location.pathname)

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      {!isPortalPage && <Navbar />}
      <div className="mx-auto min-h-screen max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

