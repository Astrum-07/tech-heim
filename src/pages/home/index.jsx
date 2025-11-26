import React from 'react'
import Showcase from '../../components/home/Showcase'
import Mouse from '../../components/home/Mouse'
import Blog from '../blog'
import Serias from '../../components/home/Serias'


const Home = () => {
  return (
    <div>
        <Showcase/>
     
        <Mouse/>
        <Serias/>
        <Blog/>
    </div>
  )
}

export default Home