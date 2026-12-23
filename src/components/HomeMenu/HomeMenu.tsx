import { useState } from 'react'
import Collapse from '@mui/material/Collapse'
import { MenuButton, MenuButtonRow } from './HomeMenu.styles'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

export default function HomeMenu() {
  const sizes = ['S', 'M', 'L', 'XL']
  const menuButtons = ['Options', 'Size', 'Color', 'Price']
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  return (
    <>
      <MenuButtonRow>
        {menuButtons.map((name) => (
          <div key={name}>
            <MenuButton
              endIcon={<KeyboardArrowDownIcon />}
              aria-expanded={openMenu === name}
              onClick={() => setOpenMenu((current) => current === name ? null : name)}
            >
              {name}
            </MenuButton>
            <Collapse in={openMenu !== name} timeout="auto" unmountOnExit>
              <h2>{name}</h2>
              {openMenu === 'name' && (
                <MenuButtonRow>
                  {sizes.map((size) => (
                    <MenuButton key={size} >
                      {size}
                    </MenuButton>
                  ))}
                </MenuButtonRow>
              )}
            </Collapse>
          </div>
        )
        )
        }

      </MenuButtonRow>

    </>
  )
}