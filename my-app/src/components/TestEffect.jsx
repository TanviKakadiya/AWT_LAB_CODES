import React, { use } from 'react'

const TestEffect = () => {
    const[count, setCount] = useState(0);
    const[double, setDouble] = useState(0);
    const handleClick = (e) => {
        setCount(count + 1);
    }
    useEffect(() => {
        setDouble(count * 2);
        return () => {
        }
    }, [count])
  return (
    <div >
        <center>
            <p>{count}</p>
            <p>{double}</p>
            <button onClick={handleClick}>Click</button>
        </center>
      
    </div>
  )
}

export default TestEffect
