import React from 'react'
import Showcase from '../../components/home/Showcase'
import Mouse from '../../components/home/Mouse'
import Blog from '../blog'
import Serias from '../../components/home/Serias'
import Tovar from '../../components/home/Tovar'
import Brand from '../../components/home/Brand'
import Newpro from '../../components/home/Newpro'
import Best from '../../components/home/Best'




const Home = () => {
  return (
    <div>
        <Showcase/>
        <Tovar/>
        <Mouse/>
        <Newpro/>
        <Serias/>
        <Best/>
        <Brand/>
        <Blog/>
    </div>
  )
}

export default Home