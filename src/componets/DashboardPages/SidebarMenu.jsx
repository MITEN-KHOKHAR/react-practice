import { Link } from 'react-router-dom'

function SidebarMenu() {
  return (
    <div className="text-lg p-5">   
        <nav className='flex justify-center gap-5'>   
        <Link to='/home'><>home</></Link>
        <Link to='/about'><>about</></Link>
        <Link to='/design'><>design</></Link>
        <Link to='/product'><>product</></Link>
        </nav>
    </div>
  )
}

export default SidebarMenu