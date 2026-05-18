import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../../api/axiosInstance";
import { Box, Button, CircularProgress, IconButton, InputAdornment, TextField, Typography } from "@mui/material";

import { toast } from "react-toastify";
import { useState } from "react";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import type { IChangePasswordInputs } from "../../../Interface/Authinterface";

export default function ChangePass() {
  const navigate = useNavigate();
  const [ShowOldPassword , setShowOldPassword] =useState(false);
  const [ShowPassword , setShowPassword] =useState(false);
  const [ShowConfirmPassword , setShowConfirmPassword] =useState(false);
  const{register , handleSubmit, watch,formState:{errors ,isSubmitting}}= useForm<IChangePasswordInputs>()
  const onSubmit =async(data: IChangePasswordInputs )=>{
    try {
      const response = await axiosInstance.post("/portal/users/change-password",data)
      toast.success(response.data.message || "OTP sent to your email")
      navigate("/auth/reset-password")
    } catch (error) {
      console.log(error)
      toast.error(error)
    } 
  }
  return (
     <>
    <Box>
      <Typography variant="h4" fontWeight= "bold">Change Password</Typography>
      <Typography variant="body2" sx={{mb:5}} >Welcome back please enter your details</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
        sx={{mt:1,mb:1}}
        fullWidth
        id="password"
        size="small"
        label="Old Password"
        type={ShowOldPassword ? "text" : "password"}
        autoComplete="current-password"
        error={!!errors.oldPassword} helperText={errors.oldPassword?.message}
        {...register("oldPassword",{
            required:"password is required",
            minLength:{value:6,message:"min length is 6"}
            }
         )}
         slotProps={{
          input:{
            endAdornment:(
              <InputAdornment position="end">
                <IconButton onClick={()=> setShowOldPassword(!ShowOldPassword)} edge="end">
                  {ShowOldPassword ? <VisibilityOff/> : <Visibility/>}
                </IconButton>
              </InputAdornment>
            )
          }
         }}
       />

       <TextField
        sx={{mt:1,mb:1}}
        fullWidth
        id="password"
        size="small"
        label="New Password"
        type={ShowPassword ? "text" : "password"}
        autoComplete="current-password"
        error={!!errors.newPassword} helperText={errors.newPassword?.message}
        {...register("newPassword",{
            required:"newPassword is required",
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
            validate: (value) => value === watch('newPassword') || "Passwords don`t match !"
            }
         )}
         slotProps={{
          input:{
            endAdornment:(
              <InputAdornment position="end">
                <IconButton onClick={()=> setShowConfirmPassword(!ShowConfirmPassword)} edge="end">
                  {ShowConfirmPassword ? <VisibilityOff/> : <Visibility/>}
                </IconButton>
              </InputAdornment>
            )
          }
         }}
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
