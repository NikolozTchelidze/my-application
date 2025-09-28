import { inject, Injectable } from "@angular/core";
import { ApiService } from "./api.service";

@Injectable({
    providedIn: 'root'
})

export class UsersListService {
    private apiService = inject(ApiService);

    getUsersList() {
        return this.apiService.get('users');
    }
}
