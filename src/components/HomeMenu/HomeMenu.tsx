import { useState } from 'react'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import {MenuButton} from './HomeMenu.styles'
import Collapse from '@mui/material/Collapse'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

export default function HomeMenu() {
    const menuButtons = ['Options', 'Size', 'Color', 'Price']
    const [openMenu, setOpenMenu] = useState<string | null>(null)
  return (
    <>
    
      <Stack >
  {menuButtons.map((name) => (
    <MenuButton
      key={name}
      endIcon={<KeyboardArrowDownIcon />}
      aria-expanded={openMenu === name}
      onClick={() => setOpenMenu((current) => current === name ? null : name)}
    >
      {name}
    </MenuButton>
  ))}
</Stack>
      <Collapse in={openMenu !== null} timeout="auto" unmountOnExit>
        <h2>{openMenu}</h2>
        {openMenu === 'Size' && <p>Choose a size</p>}
      </Collapse>
    </>
  )
}