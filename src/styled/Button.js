import styled from "styled-components"
 export const Button = styled.button`
    background: black;
    color: white;
    min-width: 220px;
    height: 44px;
    padding: 10px 18px;
    border-radius: 5px;
    border: 1px solid transparent;
    font-size: 16px;
    transition: 0.4s background ease-out;
    &:hover{
        background-color: white;
        border: 1px solid black;
        color:black;
        transition: 0.3s background ease-in;
        cursor: pointer;
    }
`;
 export const OutlineButton = styled(Button)`
    background: white;
    color: black;
    min-width: 220px;
    height: 44px;
    padding: 10px 18px;
    border-radius: 5px;
    border: 1px solid black;
    font-size: 16px;
    transition: 0.4s background ease-out;
    &:hover{
        background-color: black;
        border: 1px solid black;
        color:white;
        transition: 0.3s background ease-in;
        cursor: pointer;
    }
`;