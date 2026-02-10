import { useEffect } from 'react'
import './App.css'
import Container from '@mui/material/Container';
import Header from './components/Header';
import RouterConfig from './config/RouterConfig';
import Loading from './components/Loading';


function App() {
  return (
    <Container maxWidth='xl'>
      <Loading />
      <Header />
      <RouterConfig />
    </Container>
  )
}

export default App
