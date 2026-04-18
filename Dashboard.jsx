import {
  Box, Button, Typography, Paper,
  Avatar, Chip
} from "@mui/material";
import LogoutIcon        from "@mui/icons-material/Logout";
import CheckCircleIcon   from "@mui/icons-material/CheckCircle";

function Dashboard({ user, onLogout }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={24}
        sx={{
          p: 5,
          borderRadius: 4,
          maxWidth: 420,
          width: "100%",
          textAlign: "center",
        }}
      >
        <CheckCircleIcon sx={{ fontSize: 60, color: "#4caf50", mb: 2 }} />

        <Typography variant="h4" fontWeight={800} mb={1}>
          Login Successful!
        </Typography>

        <Avatar
          sx={{
            width: 70, height: 70,
            mx: "auto",
            my: 2,
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            fontSize: "1.8rem",
            fontWeight: 700,
          }}
        >
          {user.name[0]}
        </Avatar>

        <Typography variant="h5" fontWeight={700}>
          {user.name}
        </Typography>
        <Chip
          label={user.email}
          sx={{ mt: 1, mb: 3 }}
          variant="outlined"
        />

        <Button
          fullWidth
          variant="contained"
          startIcon={<LogoutIcon />}
          onClick={onLogout}
          sx={{
            borderRadius: 2,
            py: 1.5,
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            fontWeight: 700,
          }}
        >
          Logout
        </Button>
      </Paper>
    </Box>
  );
}

export default Dashboard;