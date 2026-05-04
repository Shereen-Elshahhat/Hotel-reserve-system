import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";


export default function UserMasterLayout() {
  return (
    <Box>
        user master layout
        <Outlet/>
    </Box>
  )
}
