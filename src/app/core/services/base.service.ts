import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { environment } from "../../../environments/environment.development";
import { HttpGetParam } from "../../models/shared/httpGetParam";
import { Observable } from "rxjs";

export class BaseService {
    apiUrl: string = environment.ApiUrl;
    private readonly uplHeader = new HttpHeaders({
        cenctype: 'multipart/form-data',
    });
    constructor(public http: HttpClient, private endpoint: string) {
    }
    protected get<T>(apiName: string) {
        return this.http.get<T>(`${this.apiUrl}/${this.endpoint}/${apiName}`);
    }
    protected getWithParams<T>(apiName: string, parameters: HttpGetParam[]) {
        let params = new HttpParams();
        parameters.forEach(item => {
            params = params.set(item.key, item.value);
        });
        return this.http.get<T>(`${this.apiUrl}/${this.endpoint}/${apiName}`, { params });
    }
    protected post<T>(apiName: string, body: T) {
        return this.http.post(`${this.apiUrl}/${this.endpoint}/${apiName}`, body);
    }
    protected put<T>(apiName: string, body: T) {
        return this.http.put(`${this.apiUrl}/${this.endpoint}/${apiName}`, body);
    }
    protected putWithParam<T>(apiName: string,id:number) {
        return this.http.put(`${this.apiUrl}/${this.endpoint}/${apiName}?id=${id}`,null);
    }
    protected delete<T>(apiName: string, id: number) {
        return this.http.delete(`${this.apiUrl}/${this.endpoint}/${apiName}?id=${id}`);
    }
    protected deleteWithParams<T>(apiName: string, parameters: HttpGetParam[]) {
        let params = new HttpParams();
        parameters.forEach(item => {
            params = params.set(item.key, item.value);
        });
        return this.http.delete<T>(`${this.apiUrl}/${this.endpoint}/${apiName}`, { params });
    }
    protected getById<T>(apiName: string, id: number): Observable<T> {
        return this.http.get<T>(`${this.apiUrl}/${this.endpoint}/${apiName}?id=${id}`);
    }
    protected postFormData<T>(
        methodName: string,
        formData: FormData
    ): Observable<T> {
        return this.http.post<T>(
            `${this.apiUrl}/${this.endpoint}/${methodName}`,
            formData,
            { headers: this.uplHeader }
        );
    }


}