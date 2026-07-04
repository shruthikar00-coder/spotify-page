import {Box ,Typography } from "@mui/material";

function PlaylistCard({title}){
    return(
        <Box sx={{
               bgcolor:"#1E293B",
            borderRadius:2,
            p:5,
            cursor:"pointer", 
            "&:hover":{backgroundColor: "#0F4C75"},
            textAlign:"center"
        }}>
            <Box sx={{
                height:"120px",
                borderRadius:3,
                mb:3,
                // bgcolor:" #06B6D4"
               bgcolor: "#06B6D4"
            }}/> 
                <Typography variant="h6">{title}</Typography>
                <Typography variant="caption" color="gray">Playlist</Typography>
        </Box>
    )
}
export default PlaylistCard