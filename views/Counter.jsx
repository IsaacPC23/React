import React, { useState } from "react";

const Count = ({name}) => {
    const [count, setCount] = useState(0)
    const suma = () => {
        setCount(count + 1)
    }

    const resta = () => {
        setCount(count - 1)
    }
  
    return (
        <>
        <h1>Hola {name}, Contador: {count}</h1>
        <button onClick={suma}>Suma</button>
        <button onClick={resta}>Resta</button>
        </>
    )
}

export default Count