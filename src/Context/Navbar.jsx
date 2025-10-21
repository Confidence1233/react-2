// import React from 'react'
// import { Link } from 'react-router-dom'


// function Navbar() {
//   return (
//     <div>
//         <header className='head '>
//             <div className='mod'><span className='black'>M</span>
//             <span className='black'>o</span>
//             <span className='black'>d</span>
//             <span className='black'>e</span>
//             <span className='black'>r</span>
//             <span className='black'>n</span>
//             <span className='blue'>B</span>
//             <span className='blue'>l</span>
//             <span className='blue'>o</span>
//             <span className='blue'>g</span>
//             </div>
            
//             <ul className='flex  gap-12 items-center font-semibold'>
//                 <li><Link to="/home"><h1 className='px-3 py-2 border border-white hover:bg-blue-700 '>🏠Home</h1></Link></li>
//                 <li><Link to="/about"><h1 className='px-3 py-2 border border-white hover:bg-blue-700'> 🤲About</h1></Link></li>
//                 <li><Link to="/contact"><h1 className='px-3 py-2 border border-white hover:bg-blue-700'> ✉️Contact</h1></Link></li>
//             </ul>
//         </header>
//     </div>
//   )
// }

// export default Navbar;



import React, { useContext } from 'react'
import { ThemeContext } from '../Context/ThemeContext';


function Navbar() {

    const {setIslightmode , IslightMode} = useContext(ThemeContext)

    console.log(IslightMode);
    return (
        <div>
            <nav>
                <ul>
                    <li>Home</li>
                    <li>About </li>
                    <li>Contact</li>
                </ul>
                <div className="">
                    <button onClick={()=> setIslightmode(!IslightMode)}>LightMode</button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar;
