import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";


export default function AuthLayout() {
  return (
    <>
    <Box>
      auth system 
      <Box>
        navbar
        <Box>
          <Outlet/>
        </Box>
      </Box>
    </Box>
    </>
  )
}
