import { Module } from '@nestjs/common';
import { PatreonService } from './patreon.service';
import { PatreonController } from './patreon.controller';

@Module({
  controllers: [PatreonController],
  providers: [PatreonService],
  exports: [PatreonService],
})
export class PatreonModule {}
