import { BookMediaResponseDto } from '../../books/dto/book-response.dto.js';
export declare class MediaResponseDto extends BookMediaResponseDto {
}
export declare class MediaUploadResponseDto {
    asset: MediaResponseDto;
}
export declare class PhotoUploadResponseDto {
    original: MediaResponseDto;
    thumbnail: MediaResponseDto;
}
declare class PageMetadataDto {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
export declare class MediaPageResponseDto extends PageMetadataDto {
    items: MediaResponseDto[];
}
export declare class SiteProfileResponseDto {
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    avatar: MediaResponseDto | null;
    updatedAt: string;
}
export declare class AdminSiteProfileResponseDto extends SiteProfileResponseDto {
    id: number;
    avatarMediaId: number | null;
    createdAt: string;
}
export declare class AdminIdentityDto {
    id: number;
    email: string;
}
export declare class LoginResponseDto {
    admin: AdminIdentityDto;
    expiresAt: string;
}
export declare class HealthResponseDto {
    status: string;
    database: string;
    timestamp: string;
}
export {};
//# sourceMappingURL=api-response.dto.d.ts.map