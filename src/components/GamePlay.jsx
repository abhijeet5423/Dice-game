import React from 'react'
import styled from "styled-components"
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RoleDice from './RoleDice'
import { useState } from 'react'
import { Button, OutlineButton } from '../styled/Button'
import Rules from './Rules'


const GamePlay = () => {
  const [score, setscore] = useState(0);
   const [selectedNumber, setSelectedNumber]= useState();
     const [currentDice, setCurrentDice] = useState(1);
   const [error, setError]= useState(" ");
   const [showRules, setShowRules]= useState(false);
     const generateRandomNumber =(min,max)=>{ 
        return Math.floor(Math.random() * (max-min)+min);};
        const roledice =() => {
            const randomNumber = generateRandomNumber(1,7);
             if(!selectedNumber){ 
              setError("YOU HAVE NOT SELECTED ANY NUMBER ");
              return;
             }

             

            setCurrentDice((prev)=> randomNumber);

          
            if (selectedNumber == randomNumber){
              setscore((prev) => prev + randomNumber);}
              else 
              setscore((prev) => prev -2 )
            setSelectedNumber(undefined);

        }
        const resetScore = ()=>
          setscore(0);
        
  return (
<MainContainer>
  <div className='top_section'>
<TotalScore score={score}/>
<NumberSelector
error = {error}
setError= {setError}
selectedNumber={selectedNumber}
setSelectedNumber={setSelectedNumber}

/>

</div>
<RoleDice
currentDice={currentDice}
roledice={roledice}

/>
<div className='btns'>

  <OutlineButton onClick={resetScore}> Reset Score</OutlineButton>
   <Button onClick={()=> setShowRules((prev)=> !prev)}> {showRules ? "Hide ": "Show " }Rules</Button>

</div>
{showRules && <Rules/>}
</MainContainer>
  )
}

export default GamePlay

const MainContainer = styled.main`
  padding-top: 70px;
  .top_section {
    display: flex;
    justify-content: space-between;
    align-items: end;}

    .btns{
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 10px;
      margin-top: 40px;
    }
    `;
