import {CanActivate, ExecutionContext, UnauthorizedException} from "@nestjs/common";
import {Observable} from "rxjs";
import dotenv from "dotenv";
import {comparePasswords} from "../utils/passComparator";
import path from "node:path";
dotenv.config({ path: path.join(__dirname, "../../.env") });

export class ApiKeyGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();

        const apikey = request.headers['x-api-key'];
        const expectedKey = process.env.xapikey;

        if (!comparePasswords(apikey, expectedKey)) {
            throw new UnauthorizedException({
                code: 'UNAUTHORIZED',
                message: 'Unauthorized',
            });
        }
        return true;
    }
}