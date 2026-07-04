import { Box, IconButton, Slider, Typography } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";

function Player() {
  return (
    <Box sx={{
      height: 80,
bgcolor:" #1E1B4B",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      px: 3,
      color: "white"
    }}>
      <Box>
        <Typography variant="subtitle2">Song Name</Typography>
        <Typography variant="caption">Artist</Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton sx={{ color: "white" }}>
          <SkipPreviousIcon />
        </IconButton>

        <IconButton sx={{ color: "white" }}>
          <PlayArrowIcon />
        </IconButton>

        <IconButton sx={{ color: "white" }}>
          <SkipNextIcon />
        </IconButton>
      </Box>

      <Box sx={{ width: 200 }}>
        <Slider defaultValue={30} sx={{ color: "#1DB954" }} />
      </Box>
    </Box>
  );
}

export default Player;