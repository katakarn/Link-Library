import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtServicce: JwtService,
    ){}

    // ตรวจสอบ Email และ password
    async validateUser(email:string, pass: string): Promise<any>{
        const user = await this.userService.findByEmail(email);
        if (user && (await bcrypt.compare(pass, user.hash))) {
            const { hash, ...result } = user; // เอารหัสผ่านออก
            return result;
        }
        return null;
    }

    // สร้าง Access Token
    async login(user: any){
        const payload = { email: user.email, sub: user.id }; // ข้อมูลที่จะใส่ใน Token
        return {
            access_token: this.jwtServicce.sign(payload),
        };
    }
}
