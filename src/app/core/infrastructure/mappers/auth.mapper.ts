import { AuthResponse } from '../../domain/entities/auth-response.entity';
import { LoginResponseDto } from '../dto/auth/login-response.dto';

export class AuthMapper {

  static toDomain(dto: LoginResponseDto): AuthResponse {
    return {
      token: dto.token,
      expiration: dto.expiration
    };
  }
}