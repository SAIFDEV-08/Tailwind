import React from 'react'

const App = () => {
  const btn =()=>{
    console.log("Button was clicked")
  }
  const inputchanging=(val)=>{
    console.log(val)
  }
  const pagescrolling = (elem)=>{
    console.log("Page Scrolling @ Speed: ",elem)
  }
  return (
    <div onWheel={(elem)=>{
      if(elem.deltaY > 0){
        console.log("Seedh scrolling")
      }
      else{
        console.log("Ulta scrolling")
      }
    }}>
      
      <div className="page1">
        <h1>Hello Guys from react</h1>
      <input type="text" placeholder='Enter Your Name: ' 
        onChange={function(elem){
        inputchanging(elem.target.value)
      }}
      />
      </div>
      <div className="page2">
        
      </div>
      <div className="page3">
        
      </div>
    </div>
  )
}

export default App
