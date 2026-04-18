import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Box, Button, TextField, Typography,
  Paper, Alert, CircularProgress,
  InputAdornment, IconButton
} from "@mui/material";
import VisibilityIcon        from "@mui/icons-material/Visibility";
import VisibilityOffIcon     from "@mui/icons-material/VisibilityOff";
import LockOutlinedIcon      from "@mui/icons-material/LockOutlined";

// Hardcoded valid credentials for demo
const VALID_USERS = [
  { email: "admin@example.com", password: "Admin@123", name: "Admin User" },
  { email: "user@example.com",  password: "User@123",  name: "John Doe"   },
];

function LoginForm({ onLogin }) {
  const [loading,     setLoading]     = useState(false);
  const [authError,   setAuthError]   = useState("");
  const [showPass,    setShowPass]    = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setAuthError("");

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1500));

    const found = VALID_USERS.find(
      (u) => u.email === data.email && u.password === data.password
    );

    if (found) {
      onLogin({ name: found.name, email: found.email });
    } else {
      setAuthError("Invalid email or password. Please try again.");
    }

    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        elevation={24}
        sx={{
          p: 5,
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          background: "rgba(255,255,255,0.97)",
        }}
      >
        {/* Icon */}
        <Box textAlign="center" mb={3}>
          <Box
            sx={{
              width: 60, height: 60,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <LockOutlinedIcon sx={{ color: "white", fontSize: 30 }} />
          </Box>
          <Typography variant="h4" fontWeight={800} color="#1a1a2e">
            Welcome Back
          </Typography>
          <Typography color="text.secondary" mt={0.5}>
            Sign in to your account
          </Typography>
        </Box>

        {/* Error Alert */}
        {authError && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {authError}
          </Alert>
        )}

        {/* Demo credentials */}
        <Alert severity="info" sx={{ mb: 3, borderRadius: 2, fontSize: "0.8rem" }}>
          Demo: <strong>admin@example.com</strong> / <strong>Admin@123</strong>
        </Alert>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* Email */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            margin="normal"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            type={showPass ? "text" : "password"}
            margin="normal"
            error={!!errors.password}
            helperText={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(!showPass)}>
                    {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: "1rem",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              "&:hover": {
                background: "linear-gradient(135deg, #5a6fd6, #6a3f91)",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Sign In"
            )}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginForm;