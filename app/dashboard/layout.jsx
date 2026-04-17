import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

const layout = ({ children }) => {
  return (
    <div className="flex w-full h-screen">
      
      <div className="w-64 bg-gray-100 shadow-2xl">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col bg-gray-50">
        
        <Header />

        <div className="flex-1 overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  )
}

export default layout
