import React, { useEffect, useState } from 'react'

function ApiTest  ()  {
    const[data, setData] = useState([]); // store API data
    const[loading, setLoading] = useState([]); //loading state
    const[error, setError] = useState([]); //error state

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => setData(data))
        .catch(error => setError(error.message))
    })

  return (
    <div>
      
    </div>
  )
}

export default ApiTest
