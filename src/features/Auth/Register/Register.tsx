import { Box, Button, CircularProgress, IconButton, InputAdornment, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import {useForm} from 'react-hook-form'
import type { IRegisterInputs } from "../../../Interface/Authinterface";
import { axiosInstance } from "../../../api/axiosInstance";
import { toast } from "react-toastify";
import  VisibilityOff  from '@mui/icons-material/VisibilityOff';
import  Visibility  from '@mui/icons-material/Visibility';
import { useState } from "react";
import CloudUpload from "@mui/icons-material/CloudUpload";


export default function Register() {
  const navigate = useNavigate();
  const [ShowPassword , setShowPassword] =useState(false);
  const [ShowConfirmPassword , setShowConfirmPassword] =useState(false);
  const{register , handleSubmit,watch,formState:{errors ,isSubmitting}}= useForm<IRegisterInputs>({ defaultValues:{userName:"",email:"",password:"",confirmPassword:"",phoneNumber:"",country:"",role:"user"}})
  const onSubmit =async(data: IRegisterInputs)=>{
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      const value = data[key as keyof IRegisterInputs];
      if(key == "profileImage" && value instanceof FileList){
           if(value[0]) formData.append(key,value[0])
          } else{
          formData.append(key,value as string)
        }
    });

    try {
      await axiosInstance.post("/portal/users",formData)
      toast.success("you already created account successfully")
      navigate("/auth.login")
    } catch (error) {
      toast.error(error)
    }
  }
  return (
     <>
    <Box>
      <Typography variant="h4" fontWeight= "bold">Register</Typography>
      <Typography variant="body2" sx={{mb:5}} >Welcome back please enter your details</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
         fullWidth
         id="userName"
         size="small"
         label="userName"
         type="userName"
         autoComplete="current-userName"
         error={!!errors.userName}
         helperText={errors.userName?.message}
         {...register("userName",{
             required:"userName is required",
         })}
        /> 
        <TextField
         sx={{mt:1}}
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
        sx={{mt:1}}
         fullWidth
         id="country"
         size="small"
         label="Country"
         type="country"
         autoComplete="current-country"
         error={!!errors.country}
         helperText={errors.country?.message}
         {...register("country",{
             required:"country is required",
         })}
        /> 

        <TextField
        sx={{mt:1}}
         fullWidth
         id="phoneNumber"
         size="small"
         label="phoneNumber"
         type="phoneNumber"
         error={!!errors.phoneNumber}
         helperText={errors.phoneNumber?.message}
         {...register("phoneNumber",{
             required:"phoneNumber is required",
         })}
        /> 
        <TextField
        sx={{mt:1}}
        fullWidth
        id="password"
        size="small"
        label="Password"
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
        sx={{mt:1}}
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
                <IconButton onClick={()=> setShowConfirmPassword(!ShowConfirmPassword)} edge="end">
                  {ShowConfirmPassword ? <VisibilityOff/> : <Visibility/>}
                </IconButton>
              </InputAdornment>
            )
          }
         }}
       />

       <Box sx={{mt:1,mb:1, width:"100%"}} >
        <Button fullWidth variant="outlined" component ="label" startIcon={<CloudUpload/>} sx={{color: "#777" , borderColor : "#ccc", textTransform: "uppercase",px:3, py:1}}>
          Choose File <input type="file" hidden {...register("profileImage")}/>
        </Button>
        {watch("profileImage")?.[0] && (
          <Typography variant="caption" sx={{ml:2}}>
            {watch("profileImage")[0].name}
          </Typography>
        )}
       </Box>

        <Box>
          <Link to='/auth/forget-password' style={{color:"blue",textDecoration:"none"}}>Forget password</Link>
        </Box>
        <Button fullWidth type="submit" variant="contained" sx={{mt:3, fontWeight:"bold"}} disabled={isSubmitting}>
          {isSubmitting ? <CircularProgress size={24}/> : "Register"}
        </Button>
        <Typography variant="body2" sx={{mt:1 , textAlign:"center"}}>Don`t have an account ! <Link to='/auth/register' style={{color:"blue",textDecoration:"none"}}>Create an account</Link></Typography>
      </form>
    </Box>
    </>
  )
}
