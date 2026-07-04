import {Box, Typography } from "@mui/material";

function Header(){
  return(
    <Box sx={{
        display:"flex",
        height:"80px",
        justifyContent:"space-between",
        alignItems:"center",
        color:"white",
    bgcolor:"#312E81"
    
    }}
    >
        <Typography>⬅ ➡</Typography>
        <Typography>User 👤 </Typography>
        </Box>
  )
}
export default Header