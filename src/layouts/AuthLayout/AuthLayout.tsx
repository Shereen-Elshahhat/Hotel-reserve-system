import { Box, Container, Fade } from "@mui/material";
import { Outlet } from "react-router-dom";
import authImg from "../../assets/auth.jpg"
import styles from "./AuthLayout.module.css"


export default function AuthLayout() {
  return (
    <>
    <Box className={styles.wrapper}>
      <Container maxWidth={false} className={styles.container}>
        <Fade in timeout={1000}>
         <Box className={styles.card}>
          {/* left side */}
          <Box className={styles.formSide}><Outlet/> </Box>
          {/* right side */}
          <Box className={styles.imageSide}>
            <Box className={styles.image} component={"img"} src={authImg} alt="auth image"></Box>
          </Box>
         </Box>
         </Fade>
      </Container>
    </Box>
    </>
  )
}
