import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../environments/environment";



@Injectable({
    providedIn: 'root'
})


export class ApiService {
    http = inject(HttpClient);
    baseUrl = environment.apiUrl;

    get(url: string) {
        return this.http.get(`${this.baseUrl}${url}`);
    }

    post(url: string, data: any) {
        return this.http.post(`${this.baseUrl}${url}`, data);
    }

    put(url: string, data: any) {
        return this.http.put(`${this.baseUrl}${url}`, data);
    }
    
    delete(url: string) {
        return this.http.delete(`${this.baseUrl}${url}`);
    }

}