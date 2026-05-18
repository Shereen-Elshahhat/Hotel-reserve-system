import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../../api/axiosInstance";
import { Box, Button, CircularProgress, IconButton, InputAdornment, TextField, Typography } from "@mui/material";
import type { IResetPasswordInputs, IResetPasswordResponse } from "../../../Interface/Authinterface";
import { toast } from "react-toastify";
import { useState } from "react";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function ResetPass() {
  const navigate = useNavigate();
  const location = useLocation();
  const [ShowPassword , setShowPassword] =useState(false);
  const [ShowConfirmPassword , setShowConfirmPassword] =useState(false);
  const userEmail = location.state?.email || "" ;
  const{register , handleSubmit, watch,formState:{errors ,isSubmitting}}= useForm<IResetPasswordInputs>({ defaultValues:{email:userEmail,password:"",seed:""}})
  const onSubmit =async(data: IResetPasswordInputs )=>{
    try {
      const response = await axiosInstance.post<IResetPasswordResponse>("/portal/users/reset-password",data)
      toast.success(response.data.message || "OTP sent to your email")
      navigate("/auth/reset-password")
    } catch (error) {
      toast.error(error)
    } 
  }
  return (
    <>
    <Box>
      <Typography variant="h4" fontWeight= "bold">Reset Password</Typography>
      <Typography variant="body2" sx={{mb:5}} >Welcome back please enter your details</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
         fullWidth
         id="email"
         size="small"
         label="Email"
         type="email"
         autoComplete="current-email"
         error={!!errors.email}
         helperText={errors.email?.message}
         {...register("email",{
             required:"email is required",
             pattern:{
              value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/i,
              message:'invalid mail address'
             }
         })}
        />  
       <TextField
        sx={{mt:1,mb:1}}
        fullWidth
        id="password"
        size="small"
        label="New Password"
        type={ShowPassword ? "text" : "password"}
        autoComplete="current-password"
        error={!!errors.password} helperText={errors.password?.message}
        {...register("password",{
            required:"password is required",
            minLength:{value:6,message:"min length is 6"}
            }
         )}
         slotProps={{
          input:{
            endAdornment:(
              <InputAdornment position="end">
                <IconButton onClick={()=> setShowPassword(!ShowPassword)} edge="end">
                  {ShowPassword ? <VisibilityOff/> : <Visibility/>}
                </IconButton>
              </InputAdornment>
            )
          }
         }}
       />
       <TextField
        sx={{mt:1,mb:1}}
        fullWidth
        id="confirmPassword"
        size="small"
        label="Confirm password"
        type={ShowConfirmPassword ? "text" : "password"}
        autoComplete="confirmPassword"
        error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message}
        {...register("confirmPassword",{
            required:"password is required",
            validate: (value) => value === watch('password') || "Passwords don`t match !"
            }
         )}
         slotProps={{
          input:{
            endAdornment:(
              <InputAdornment position="end">
                <IconButton onClick={()=> setShowConfirmPassword(!ShowPassword)} edge="end">
                  {ShowPassword ? <VisibilityOff/> : <Visibility/>}
                </IconButton>
              </InputAdornment>
            )
          }
         }}
       />
       <TextField
        sx={{mt:1,mb:1}}
        fullWidth
        id="Seed"
        size="small"
        label="Seed"
        type="Seed"
        autoComplete="current-password"
        error={!!errors.password} helperText={errors.password?.message}
        {...register("seed",{
            required:"Seed is required",
            minLength:{value:6,message:"min length is 6"}
            }
         )}
       />
    
        
        <Box>
          <Link to='/auth/register' style={{color:"blue",textDecoration:"none"}}>Create New Account !</Link>
        </Box>
        <Button fullWidth type="submit" variant="contained" sx={{mt:3, fontWeight:"bold"}} disabled={isSubmitting}>
          {isSubmitting ? <CircularProgress size={24}/> : "Reset"}
        </Button>
        <Link to='/auth/login' style={{color:"blue",textDecoration:"none"}}>Back to Login</Link>
      </form>
    </Box>
    </>
  )
}
