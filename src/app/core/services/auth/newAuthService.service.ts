import { Injectable } from "@angular/core";
import { environment } from "../../../../environments/environment.development";
import { HttpClient } from "@angular/common/http";
import { CaptchaResponse, NewLoginRequest, NewLoginResponse } from "../../../models/auth/captcha-login-models.";

@Injectable({
    providedIn: 'root'
})
export class NewAuthService {
    apiUrl: string = environment.ApiUrl;
    constructor(private http: HttpClient) {
    }
    getCaptcha(){
        return this.http.get<CaptchaResponse>(`${this.apiUrl}/Authentication/captcha`);
    }
    login(request:NewLoginRequest){
        return this.http.post<NewLoginResponse>(`${this.apiUrl}/Authentication/login`,request);
    }
}