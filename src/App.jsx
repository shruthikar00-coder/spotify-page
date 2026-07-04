import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Body from "./components/Body";
import Player from "./components/Player";
import { Box } from "@mui/material";

function App() {
  return (
    <Box sx={{ 
        display: "flex",
         flexDirection: "column",
          height: "100vh", 
      //  background: "#E8F5E9"
   backgroundColor:"0F172A"

     }}>
      <Box sx={{ display: "flex", flex: 1 }}>
        <Sidebar />
        <Box sx={{ flex: 1 }}>
          <Header />
          <Body />
        </Box>
      </Box>
      <Player />
    </Box>
  );
}

export default App;