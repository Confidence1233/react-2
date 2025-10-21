import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function Home() {
  const [data, setData] = useState([]);
      const [loading, setloading] = useState(false);
        const [showMessage, setShowMessage] = useState(false);


    
      useEffect(() => {
        let timer;
        setloading(true);
        const res = fetch("https://dummyjson.com/posts");
    
        res
          .then((data) => data.json())
          .then((json) => {
            setData(json.posts);
            console.log(json.posts);
            setloading(false);
            setShowMessage(true);


        timer = setTimeout(() => {
            setShowMessage(false);
        }, 4000);

         
          });
          return () => clearTimeout(timer);
      }, []);

  return (
   <div>
      {loading ? (
        <div className="flex items-center justify-center h-screen bg-gray-700">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          Data is Coming please wait.....
        </div> 
      ) : (
        <div className="grid grid-cols-4 gap-3.5">
           {showMessage && <h1 className="text-center text-lg font-semibold bg-green-100 text-green-700 border border-green-400 rounded-md py-2 px-4 mb-4">Data is Now Available</h1>}
          {data.map((p, index) => ( 
            <div
              key={p.id}
              className=""
            >
             <Link to={`/post/${p.id}`} className="border">

              <h1 className=''> how to prepare A {p.name}</h1>
              <img src={p.image} alt="" width="30%" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home