import { Typography } from "@mui/material";
import React from "react";

function Footer() {
  return (
    <footer>
      <Typography
        component="p"
        variant="p"
        color= "primary"
        sx={{
          bgcolor: "#f7f7f7",
          padding: "10px",
          textAlign: "center",
          mt: 10,
        }}
      >
        Blog project with React and GraphQL | Developed by Nik Nabid - December 2026
      </Typography>
    </footer>
  );
}

export default Footer;
