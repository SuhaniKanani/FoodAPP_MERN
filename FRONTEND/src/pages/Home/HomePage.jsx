import React, { useState } from 'react'
import '../Home/HomePageCss.css'
import HeaderCompo from '../../components/Header/HeaderCompo'
import ExploreMenuCompo from '../../components/ExploreMenu/ExploreMEnuCompo'
import FoodDisplayCompo from '../../components/foodDisplay/FoodDisplayCompo'
import AppDownloadCompo from '../../components/appDownload/AppDownloadCompo'
// import FoodDisplayCompo from '../../components/foodDisplay/FoodDisplayCompo'

const HomePage = () => {

  const [category,setCategory] = useState("All");

  return (
    <div>
        <HeaderCompo />
        <ExploreMenuCompo category={category} setCategory={setCategory}/>
        <FoodDisplayCompo category={category} />
        <AppDownloadCompo />

    </div>
  )
}

export default HomePage
