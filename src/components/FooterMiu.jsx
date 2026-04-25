import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

function FooterMiu() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 2,
        px: 3,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Typography variant="body2" color="text.secondary" align="center">
        React App | Construccion de software y toma de decisiones | {new Date().getFullYear()}
      </Typography>
    </Box>
  )
}

export default FooterMiu
