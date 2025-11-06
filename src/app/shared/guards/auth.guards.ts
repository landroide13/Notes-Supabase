import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router"
import { AuthService } from "../../auth/data-access/auth-service";

export const privateGuard: CanActivateFn = async () => {

    const authServ = inject(AuthService);
    const router = inject(Router);

    const { data } = await authServ.session();

    if(!data.session){
        router.navigateByUrl('/auth/log-in');
    }

    return !!data.session;
}

export const publicGuard: CanActivateFn = async () => {

    const authServ = inject(AuthService);;
    const router = inject(Router);

    const { data } = await authServ.session();

    if(data.session){
        router.navigateByUrl('/');
    }

    return !data.session;
}



