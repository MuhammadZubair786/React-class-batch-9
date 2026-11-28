import {
    Box, Typography, TextField, Select, FormControl,
    InputLabel, MenuItem,
    RadioGroup,
    FormControlLabel,
    Radio,
    Switch
} from "@mui/material"

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';



import { useState } from "react"

export default function Form() {
    let [name, setName] = useState()
    let [city, setcity] = useState()
    return (
        <Box sx={{ maxWidth: 420, }}>
            <Typography variant="h5">
                Form MUI Build</Typography>
            <TextField
                label="Enter Your Name"
                fullWidth
                value={name}
                onChange={(e) => { setName(e.target.value) }}
            ></TextField>
            <FormControl fullWidth style={{}} sx={{ mt: 2 }}>
                <InputLabel>Select City</InputLabel>
                <Select value={city} label="Select City" onChange={(e) => { setcity(e.target.value) }}>
                    <MenuItem value="Hyderabadhyd" disabled selected>Hyderabad</MenuItem>
                    <MenuItem value="Karachi">Karachi</MenuItem>
                    <MenuItem value="Sargodha">Sargodha</MenuItem>
                </Select>


            </FormControl>

            <RadioGroup
                sx={{
                    '& .MuiRadio-root.Mui-checked': {
                        color: 'red',

                    },
                }}
            >
                <FormControlLabel value="a" control={<Radio />} label="Option A" />
                <FormControlLabel value="b" control={<Radio />} label="Option B" />

            </RadioGroup>

            <FormControlLabel
                control={<Switch color="success"
                />}
                label="Notification On/Off"
            >

            </FormControlLabel>
            <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image="/static/images/cards/contemplative-reptile.jpg"
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Lizard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>

            



        </Box>
    )

}