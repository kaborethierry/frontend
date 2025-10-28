import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import "./Navbar.css";
import logo from "../../assets/images/logo.png"; // ✅ chemin corrigé

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    "Accueil",
    "À propos",
    "Conférences",
    "Formations",
    "Livre",
    "Blog",
    "Contact",
  ];

  const drawer = (
    <Box sx={{ width: 250, p: 2 }}>
      {/* Bouton fermer */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Logo */}
      <Box sx={{ textAlign: "center", my: 2 }}>
        <img src={logo} alt="Leader Aigle" className="drawer-logo" />
      </Box>

      {/* Menu */}
      <List>
        {menuItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton onClick={handleDrawerToggle}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Réseaux sociaux */}
      <Box className="social-icons">
        <IconButton><FacebookIcon /></IconButton>
        <IconButton><InstagramIcon /></IconButton>
        <IconButton><LinkedInIcon /></IconButton>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        elevation={0}
      >
        <Toolbar className="toolbar">
          {/* Logo */}
          <Box className="logo">
            <img src={logo} alt="Leader Aigle" />
          </Box>

          {/* Menu Desktop */}
          <Box className="menu">
            {menuItems.map((item) => (
              <Button key={item} className="nav-link">
                {item}
              </Button>
            ))}
          </Box>

          {/* CTA */}
          <Button variant="contained" className="cta-btn">
            Réserver une conférence
          </Button>

          {/* Menu Mobile */}
          <IconButton
            edge="end"
            onClick={handleDrawerToggle}
            className="menu-icon"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer Mobile */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
