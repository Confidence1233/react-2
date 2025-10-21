// import React from 'react'

// import Navbar from './componet/Navbar'
// import { BrowserRouter, Route, Routes, } from 'react-router-dom'
// import Home from './componet/Home'
// import About from './componet/About'
// import Contact from './componet/Contact'

// function App() {
//   return (
//     <div>
//      <BrowserRouter> 
//      <Navbar />
//        <Routes>
//         <Route path="/home" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//        </Routes>
//      </BrowserRouter>
     
//     </div>
//   )
// }

// export default App



import React, { useContext } from 'react'
import { ThemeContext } from './Context/ThemeContext'
import UserPreview from './Context/UserPreview'
import Navbar from './Context/Navbar'
 
function App() {
  const { IslightMode} = useContext(ThemeContext)
  console.log(IslightMode)
  return (
    <div className={`${ IslightMode ? "light" : "dark"}`}>
      <h1>hello welcome</h1>
 <div >
   <Navbar />
     Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, officia! Modi, inventore blanditiis ipsam deleniti commodi qui ab suscipit explicabo.
 </div>

 {/* <UserPreview /> */}
    </div>
    
  )
}

export default App