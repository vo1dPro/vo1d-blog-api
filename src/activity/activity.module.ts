import { Controller, Get, Post, Body, Headers, HttpCode, Module } from '@nestjs/common';
import { IsInt, Max, Min } from 'class-validator';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { ActivityService } from './activity.service.js';

class UsageDto {
  @IsInt()
  @Min(0)
  @Max(Number.MAX_SAFE_INTEGER)
  total!: number;
}

@Controller('activity')
class ActivityController {
  constructor(private readonly service: ActivityService) {}
  @Get()
  read() {
    return this.service.read();
  }
  @ApiExcludeEndpoint()
  @Post('usage')
  @HttpCode(204)
  upload(@Headers('authorization') authorization: string | undefined, @Body() body: UsageDto) {
    return this.service.upload(authorization, body.total);
  }
}

@Module({ providers: [ActivityService], controllers: [ActivityController] })
export class ActivityModule {}
