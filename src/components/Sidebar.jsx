import {Box, Typography } from "@mui/material";

function Sidebar(){
    return(
        <Box sx={{
            display:"flex",
            flexDirection:"column",
            gap:6,
            bgcolor:"#083344",
            width:"280px",
            padding:3,
            color:"white"
        }}>
        <Typography variant="h3">🎵SPOTIFY</Typography>
        <Typography>🏠 Home</Typography>
        <Typography>🔍 Search</Typography>
        <Typography>📚 Your library</Typography>
        <hr style={{width:"100%"}}/>
        <Typography>➕ Create Playlist</Typography>
        <Typography>❤️ Liked Songs</Typography>
        </Box>
        
    )
}
 export default Sidebar