import React, { useState } from 'react'
import styled from 'styled-components'
const RoleDice = ({currentDice, roledice}) => {
  

    
  return (
<DiceContainer>
    <div className='dice' onClick={roledice}>
      <img src={`/images/dice_${currentDice}.png`} alt="" />
      <p>Click on Dice to roll</p>
    </div>
    </DiceContainer>
    
  )
}

export default RoleDice

const DiceContainer = styled.div`
margin-top: 48px;
display: flex;
justify-content: center;
p{
    display: flex;
    justify-content: center;
    font-weight: 700;
}
.dice{
    cursor: pointer;
}

`;