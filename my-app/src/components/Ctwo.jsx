import React from 'react'
import Cfour from './Cfour'
import Cfive from './Cfive'

const Ctwo = ({unm}) => {
    return (
        <div style={{display: 'inline-block', margin: '4px 10px', border: '2px solid black'}}>
            <Cfour/>
            <Cfive uname = {unm}/>
        </div>
    )
}

export default Ctwo