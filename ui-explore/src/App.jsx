import { Typography, Button } from '@mui/material';
import SendIcon from "@mui/icons-material/Send"
import EmailIcon from '@mui/icons-material/Email';
import "./App.css"
import Form from './Components/Form';

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <Typography variant="h6" >
        Welcome To Mui
      </Typography>
      <Typography variant="body1" color="text.secondary" >
        Mui Comp
      </Typography>
      <Button variant="text">Text Button</Button>
      <Button variant='contained' className='btn'>
        New Button
      </Button>
      <Button variant='outlined' color='secondary' endIcon={<SendIcon />} >
        New Button
      </Button>
      <Button variant='outlined' color='secondary' startIcon={<EmailIcon />} >
        Send Email Button
      </Button>
      <Form />


    </div>
  )
}