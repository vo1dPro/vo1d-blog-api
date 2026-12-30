import { StreamableFile } from '@nestjs/common';
import type { Request, Response } from 'express';
import { IdParamDto } from '../common/dto/id-param.dto.js';
import { MediaService } from './media.service.js';
export declare class MediaController {
    private readonly media;
    constructor(media: MediaService);
    content(params: IdParamDto, request: Request, response: Response): Promise<StreamableFile | undefined>;
}
//# sourceMappingURL=media.controller.d.ts.map