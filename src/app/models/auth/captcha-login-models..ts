export interface CaptchaResponse{
    captchaId:string,
    image:string
}
export interface NewLoginRequest{
    userName:string,
    password:string,
    captchaId:string,
    captchaCode:string
}
export interface NewLoginResponse{
    displayname:string,
    agentCode:number,
    techCode:string,
    token:string,
    userId:string,
    userName:string,
    isSuccess:boolean
}
