import {Box} from '@mui/material'
import Sidebar from '../../features/Admin/Sidebar/Sidebar'
import { Outlet } from 'react-router-dom'

export default function MasterLayout() {
  return (
    <Box>
      <Sidebar/>dfbd
      <Box>
        navbar
        <Box>
          <Outlet/>
        </Box>
      </Box>
    </Box>
  )
}
  