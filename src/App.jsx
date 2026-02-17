import React from 'react'
import Stepper from './components/Stepper'

const App = () => {
  let steps=[
   'Order','Address','Payment','Order Confirmed ☑️'
  ];


  return (
    <div>
    <Stepper steps={steps}/>
    </div>
  )
}

export default App
