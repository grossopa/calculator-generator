import { Tabs, Tab } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'next/link';

function LayoutHeaderView({ activeTab = 'arithmetic' }) {
  return (
    <AppBar position="static" className="noprint">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu">
          <MenuIcon />
        </IconButton>

        <Tabs
          value={activeTab}
          aria-label="功能导航"
          sx={{
            flexGrow: 1,
            '& .MuiTab-root': { color: 'rgba(255, 255, 255, 0.72)' },
            '& .MuiTab-root.Mui-selected': { color: '#fff' },
            '& .MuiTabs-indicator': { backgroundColor: '#fff' },
          }}
        >
          <Tab component={Link} href="/" value="arithmetic" label="四则运算" />
          <Tab component={Link} href="/word-problems" value="wordProblems" label="应用题" />
        </Tabs>
      </Toolbar>
    </AppBar>
  )
}

export default LayoutHeaderView
