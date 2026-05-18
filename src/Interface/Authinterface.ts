export interface IUser{
    _id: string;
    email: string;
    userName: string;
    role:"admin"|"user"
}

export interface IloginIputs{
    email: string;
    password: string
}

export interface IloginResponse{
    message: string;
    data: {
        token : string;
        user:IUser
    }
}

export interface IForgetPasswordInputs {
    email : string
}

export interface IForgetPasswordResponse{
    success: boolean;
    message: string;
    data: null
}

export interface IResetPasswordInputs {
    email : string;
    password  :string;
    confirmPassword : string;
    seed : string
}

export interface IResetPasswordResponse{
    success: boolean;
    message: string;
    data: null
}

export interface IChangePasswordInputs {
    oldPassword : string;
    newPassword  :string;
    confirmPassword : string;
}

export interface IChangePasswordResponse{
    success: boolean;
    message: string;
    data: null
}

export interface IRegisterInputs {
    userName : string;
    email  :string;
    password : string;
    confirmPassword : string ;
    phoneNumber : string;
    country : string ;
    role: string;
    profileImage? : FileList;

}

