export class CreateUserDto {
    first_name: string;
    last_name: string;
    email: string;
    code: string;
    telephone: string;
    password: string;
    role: string;
    is_active: boolean;
    created_at: Date;
    updated_at: Date;
}
