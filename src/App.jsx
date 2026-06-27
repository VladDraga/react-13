import { Component } from 'react'
import { Container } from './Components/Container/Container'
import { GlobalStyle } from './Components/GlobalStyle'
import { Modal } from './Components/Modal/Modal'
import { StyledButton } from './Components/Modal/Modal.styled'


class App extends Component {
    state = {
      showModal: false
    }
    
    toogleModal = () => {
      this.setState(({ showModal }) => ({
        showModal: !showModal
      }));
    }

  render(){
    return(
      <Container>
        <StyledButton type='button' onClick={this.toogleModal} style={{ marginTop: '40px' }}>
          Open Modal
        </StyledButton>
        
        {this.state.showModal && (
          <Modal onClose={this.toogleModal}>
            <p>Get out of here!</p>
            
            <StyledButton type='button' onClick={this.toogleModal}>
              Close
            </StyledButton>
          </Modal> 
        )}
        <GlobalStyle />
      </Container>
    )
  }
}

export default App
