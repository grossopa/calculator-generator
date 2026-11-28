import { Tabs, Tab, Box } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';

function LayoutHeaderView() {
  return (
    <AppBar position="static" className="noprint">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu">
          <MenuIcon />
        </IconButton>

        <Tabs value="addMinus" aria-label="simple tabs example"
          sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}>
          <Tab label="四则运算" value="addMinus" />
        </Tabs>
        <Box sx={{ flexGrow: 1 }} />
      </Toolbar>
    </AppBar>
  )
}

export default LayoutHeaderView