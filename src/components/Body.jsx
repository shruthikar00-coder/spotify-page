import { Box, Typography } from "@mui/material";
import PlaylistCard from "./PlaylistCard";

function Body(){
    return(
        <Box sx={{p:3,color:"white"}}>
            <Typography variant="h3" sx={{fontWeight:"bold", mb:3 , color:"black"}}>Good Evening</Typography>
            <Box sx={{
                display:"grid",
                gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",
                gap:3,
            }}>
                <PlaylistCard title="Daily Mix 1"/>
                 <PlaylistCard title="Top Hits"/>
                  <PlaylistCard title="Workout"/>
                   <PlaylistCard title="Chill Vibes"/>
            </Box>
        </Box>
    )
}
export default Body