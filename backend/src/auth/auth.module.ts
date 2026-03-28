import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PatreonStrategy } from './patreon.strategy';
import { JwtStrategy } from './jwt.strategy';
import { PatreonModule } from '../patreon/patreon.module';

@Module({
  imports: [
    PassportModule,
    PatreonModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PatreonStrategy, JwtStrategy],
})
export class AuthModule {}
