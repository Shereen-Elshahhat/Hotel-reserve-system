import { Box, Button, CircularProgress, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import {useForm} from 'react-hook-form'
import type { IloginIputs, IloginResponse } from "../../../Interface/Authinterface";
import { axiosInstance } from "../../../api/axiosInstance";
import { toast } from "react-toastify";
import { useAppDispatch } from "../../../Redux/store/hook";
import { setLogin } from "../../../Redux/Slices/authSlice";

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const{register , handleSubmit,formState:{errors ,isSubmitting}}= useForm<IloginIputs>({ defaultValues:{email:"",password:""}})
  const onSubmit =async(data: IloginIputs)=>{
    try {
       const response = await axiosInstance.post<IloginResponse>('/portal/users/login',data)
       const { token , user} = response.data.data;
       toast.success("login successfully")
       //update redux store 
       dispatch(
        setLogin({
          user: user,
          token: token,
          role: user.role,
        })
       );
       if(user.role === "admin"){
        navigate("/admin/home")   //go to dashboard
       }else{
        navigate("/")             //go to landing page
       }

    } catch (error) {
       console.log(error)
       toast.error(error)
    }
  }
  return (
    <>
    <Box>
      <Typography variant="h4" fontWeight= "bold">Login</Typography>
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
         label="password"
         type="password"
         autoComplete="current-password"
         error={!!errors.password} helperText={errors.password?.message}
         {...register("password",{
             required:"password is required",
             minLength:{value:6,message:"min length is 6"}
             }
          )}
        />
        <Box>
          <Link to='/auth/forget-password' style={{color:"blue",textDecoration:"none"}}>Forget password</Link>
        </Box>
        <Button fullWidth type="submit" variant="contained" sx={{mt:3, fontWeight:"bold"}} disabled={isSubmitting}>
          {isSubmitting ? <CircularProgress size={24}/> : "Login"}
        </Button>
        <Typography variant="body2" sx={{mt:1 , textAlign:"center"}}>Don`t have an account ! <Link to='/auth/register' style={{color:"blue",textDecoration:"none"}}>Create an account</Link></Typography>
      </form>
    </Box>
    </>
  )
}
