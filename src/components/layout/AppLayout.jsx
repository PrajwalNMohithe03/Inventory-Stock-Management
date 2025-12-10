import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Navbar } from './Navbar'

const portalRoutes = ['/admin', '/dealer', '/customer']

export const AppLayout = () => {
  const location = useLocation()
  const isPortalPage = portalRoutes.includes(location.pathname)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <Header />
        {!isPortalPage && <Navbar />}
        <main className="mt-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

