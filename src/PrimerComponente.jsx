import React, { useState } from 'react'

export const PrimerComponente = () => {

  const [count, setCount] = useState(0);

  const handleClick = () => {
  
  setCount(count + 1)
 }
  return (
    <>
    <div>
      <button onClick={handleClick}>
        Haz click
      </button>
      <button style={{marginLeft: '5px'}} onClick={() => setCount(0)}>
        Resetear contador
      </button>
      <p>Has hecho click {count} veces</p>
    </div>
    </>
  )
}
export default PrimerComponente