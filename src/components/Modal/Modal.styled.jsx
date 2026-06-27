import styled from "styled-components";

export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 1200;
`;

export const ModalContent = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  
  width: 90%;
  max-width: 360px; 
  padding: 24px 20px;        
  
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);
  
  text-align: center;
`;

export const StyledButton = styled.button`
  width: 100%;
  padding: 12px 20px; 
  margin-top: 12px;
  
  font-size: 15px;
  font-weight: 600;
  color: white;
  
  background-color: #4b5563;
  border: none;
  border-radius: 8px;
  
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #374151;
  }

  &:active {
    background-color: #1f2937;
  }
`;