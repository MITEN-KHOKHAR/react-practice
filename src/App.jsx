import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
// import Home from './componets/pages/Home'
// import About from './componets/pages/About'
// import Contact from './componets/pages/Contact'

// import React, {useState} from 'react'
// import Parent from './componets/Parent'
// import Child from './componets/Child'
// import ChildA from './componets/ChildA'
// import ChildD from './componets/ChildD'
// import TestProps from './componets/TestProps'
// import Section from './componets/Section'
// import Counter from './componets/WEEK-3-State-Events-Conditional-UI-Lists/Counter'
// import CurdExample from './componets/WEEK-3-State-Events-Conditional-UI-Lists/CurdExample'
// import EventsClick from './componets/WEEK-3-State-Events-Conditional-UI-Lists/EventsClick'
// import ShowHideTerneryOperater from './componets/WEEK-3-State-Events-Conditional-UI-Lists/ShowHideTerneryOperater'
// import FilterExample from './componets/WEEK-3-State-Events-Conditional-UI-Lists/FilterExample'
// import CurdDemo from './componets/WEEK-3-State-Events-Conditional-UI-Lists/CurdDemo'
// import PracticeMap8Types from './componets/WEEK-3-State-Events-Conditional-UI-Lists/PracticeMap8Types'
// import ProductListPropsDriling from './componets/PracticeTaskList/ProductListPropsDriling'

// import UseTransitoinHooks from './componets/UseTransitoinHooks'

// import { CardListProvider } from './componets/context/CardListProvider'
// import CardListItemsSecond from './componets/contextPages/CardListItemsSecond'

// import UserProvider from './componets/context/UserProvider'
// import ContextDifrentSignleFileRoute from './componets/contextPages/ContextDifrentSignleFileRoute'

// import { ModelProviderCrud } from './componets/context/ModelProviderCrud'
// import CardModelDisplay from './componets/ModelItemsDisplay'

// import { CardMenProvider } from './componets/context/CardMenProvider'
// import CardMenListHere from './componets/contextPages/CardMenListHere'
// import CardModelDatils from './componets/contextPages/CardModelDatils'

// import Slider from './componets/Slider'
// import CounterReducer from './componets/CounterReducer'

// import Login from './componets/login/Login'
// import LoginDashboard from './componets/login/loginDashboard'

// import DashboardMain from './componets/DashboardPages/DashboardMain'
// import Profile from './componets/DashboardPages/Profile'
// import Setting from './componets/DashboardPages/setting'
// import SidebarMenu from './componets/DashboardPages/SidebarMenu'

import DynamicList from './componets/DyanmicRoutesPagesSLUG/DynamicList' 
import DynamicDatils from './componets/DyanmicRoutesPagesSLUG/DynamicDatils'


function App() {
   return (
    <>
    {/* <UserProvider>   
      <ContextDifrentSignleFileRoute />
    </UserProvider> */}

    {/* <CardListProvider>
      <CardListItemsSecond />
    </CardListProvider> */}

    {/* <CardMenProvider>
      <CardMenListHere />
    </CardMenProvider> */}

    {/* <ModelProviderCrud>
      <CardModelDisplay />
    </ModelProviderCrud> */}

    {/* <Slider /> */}
    {/* <CounterReducer /> */}


      {/* <BrowserRouter>
      <nav className='p-2'>
        <Link to="/" className='p-2'>Home</Link>
        <Link to="/about" className='p-2'>About</Link>
        <Link to="/contact" className='p-2'>Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </BrowserRouter> */}


      {/* <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/loginDashBoard' element={<LoginDashboard />} />
      </Routes>
      </BrowserRouter> */}

      
        {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<h1 className='p-5 text-center'>Home Page, <br /> /dashboardMain/ type in broswer</h1>} />
          <Route path="/dashboardMain" element={<DashboardMain />} >
          <Route index element={<div>Selected an Button click option</div>} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Setting />} />
          </Route>
        </Routes>
        </BrowserRouter> */}
        

      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<DashboardMain />}>
          <Route path='profile' element={<Profile />} />
          <Route path='setting' element={<Setting />} />
        </Route>     

        <Route path='/' element={<SidebarMenu />} >
          <Route to='home'><>home</></Route>
          <Route to='about'><>about</></Route>
          <Route to='design'><>design</></Route>
          <Route to='product'><>product</></Route>
        </Route>
      </Routes>
      </BrowserRouter> */}


        <Routes>
          <Route path='/' element={<DynamicList />} />
          <Route path='/product/:id/:slug' element={<DynamicDatils />} />
        </Routes>















    </>
  )
}
export default App