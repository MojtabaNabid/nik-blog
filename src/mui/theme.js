import { createTheme } from "@mui/material";

const theme = createTheme({
  typography: {
    fontFamily: `"Nunito","Roboto","Arial"`,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightBold: 700,

    h1: {
        fontWeight: 700,
    },
    h2: {
        fontWeight: 400,
    },
    h3: {
        fontWeight: 300,
    },
  },
});

export default theme;
