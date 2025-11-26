import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/home'
import Products from './pages/Products'
import Blog from './pages/blog'
import Faq from './pages/faq'
import Contact from './pages/contact'
import Tovardetail from './components/home/Tovardetail'
import Category from './pages/category'
import Detail from './pages/detail'




const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>}>

        <Route path='/home' element={<Home/>}/>
        <Route index element={<Home/>}/>

        <Route path='/products' element={<Products/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/faq' element={<Faq/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/category/:slug' element={<Category/>}/>
        <Route path='/product/:id' element={<Detail/>}/>





        </Route>
      </Routes>


    </div>
  )
}

export default App