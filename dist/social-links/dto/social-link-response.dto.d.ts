import type { SocialLinkWithIcons } from '../social-links.service.js';
import { MediaResponseDto } from '../../common/dto/api-response.dto.js';
export declare class SocialLinkResponseDto {
    id: number;
    name: string;
    platform: string;
    url: string;
    iconKey: string;
    iconMediaId: number | null;
    darkIconMediaId: number | null;
    icon: MediaResponseDto | null;
    darkIcon: MediaResponseDto | null;
    sortOrder: number;
    isVisible: boolean;
    createdAt: string;
    updatedAt: string;
    static fromModel(socialLink: SocialLinkWithIcons): SocialLinkResponseDto;
}
export declare class SocialLinkPageResponseDto {
    items: SocialLinkResponseDto[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
//# sourceMappingURL=social-link-response.dto.d.ts.map