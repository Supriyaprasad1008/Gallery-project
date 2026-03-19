import React from 'react'
import { useState} from 'react'
import { useEffect} from 'react'
import Cards from './Components/Cards'
import axios from 'axios'

const App = () => {
  const[index,setindex]=useState(1)
  const[userData,setuserData]=useState([])
  const getData=async()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setuserData(response.data)
    console.log(response.data)
  }
  useEffect(function(){
    getData()
  },[index])
  let printUserData='Loading...'
    if(userData.length>0){
      printUserData=userData.map(function(elem,idx){
          
         return <div key={idx}>
          <Cards elem={elem}/>

         </div>
      })
    }
  return (
    <div className='bg-[#c484f1] text-[#003049] min-h-screen w-full'>
      
      <button onClick={getData}
      className="bg-gradient-to-r from-indigo-600 to-pink-500 mb-3 active:scale-95 py-5 px-5 rounded-xl">Get Data</button>
      <div className='flex flex-wrap gap-2 justify-center'>
        {printUserData}

      </div>
      <div className='flex justify-center gap-6 items-center p-4 mt-8'>
        <button 
        onClick={()=>{
          if(index > 1){
            setindex(index-1)
            setuserData([])
          }
            
        }}
        
        className='bg-gradient-to-r from-blue-600 to-cyan-500 cursor-pointer py-2 px-4 active:scale-95 rounded-xl text-white font-bold'>Prev</button>
        <h4>Page {index}</h4>
        <button 
        onClick={()=>{
          setindex(index+1)
          setuserData([])
        }}
        className='bg-gradient-to-r from-blue-600 to-cyan-500 cursor-pointer py-2 px-4 active:scale-95 rounded-xl text-white font-bold'>Next</button>
      </div>
      
    </div>
  )
}

export default App
