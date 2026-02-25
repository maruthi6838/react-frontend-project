import React, { useState } from 'react'

function Concept() {

    const [data, setCart] = useState([])

    return (
        <div>

<div>Value:{data}</div>
            <div>
                <button onClick={() => setCart(prev=>prev+1)}> Increase + </button>
            
                <button onClick={() => setCart(prev=>prev-1)}>Decrease -</button>
            </div>

        </div>

    )
}

export default Concept
