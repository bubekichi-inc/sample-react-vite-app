import { Outlet } from 'react-router'
import { Header } from '../components/Header/index.jsx'

export const BaseLayout = () => {
  return (
    <div className="base-layout">
      <Header />
      <main className="">
        <Outlet />
      </main>
    </div>
  )
}
