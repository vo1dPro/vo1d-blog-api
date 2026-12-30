declare class SiteProfileFieldsDto {
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    avatarMediaId?: number | null;
}
declare const UpdateSiteProfileDto_base: import("@nestjs/common").Type<Partial<SiteProfileFieldsDto>>;
export declare class UpdateSiteProfileDto extends UpdateSiteProfileDto_base {
}
export {};
//# sourceMappingURL=site-profile.dto.d.ts.map