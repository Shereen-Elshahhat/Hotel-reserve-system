import { Box, Button, CircularProgress, TextField, Typography } from "@mui/material";
import type { IForgetPasswordInputs, IForgetPasswordResponse } from "../../../Interface/Authinterface";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { axiosInstance } from "../../../api/axiosInstance";
import { useForm } from "react-hook-form";


export default function ForgetPass() {

  const navigate = useNavigate();
  const{register , handleSubmit,formState:{errors ,isSubmitting}}= useForm<IForgetPasswordInputs>({ defaultValues:{email:""}})
  const onSubmit =async(data: IForgetPasswordInputs)=>{
    try {
      const response = await axiosInstance.post<IForgetPasswordResponse>("/portal/users/forgot-password",data)
      toast.success(response.data.message || "OTP sent to your email")
      navigate("/auth/reset-password", {state:{email : data.email}})
    } catch (error) {
      toast.error(error)
    }

  }
  return (
    <>
    <Box>
      <Typography variant="h4" fontWeight= "bold">Forget Password</Typography>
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
    
        
        <Box>
          <Link to='/auth/forget-password' style={{color:"blue",textDecoration:"none"}}>Forget password</Link>
        </Box>
        <Button fullWidth type="submit" variant="contained" sx={{mt:3, fontWeight:"bold"}} disabled={isSubmitting}>
          {isSubmitting ? <CircularProgress size={24}/> : "Send Code"}
        </Button>
        <Typography variant="body2" sx={{mt:1 , textAlign:"center"}}>Don`t have an account ! <Link to='/auth/register' style={{color:"blue",textDecoration:"none"}}>Create an account</Link></Typography>
      </form>
    </Box>
    </>
  )
}
