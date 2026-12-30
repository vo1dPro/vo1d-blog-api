import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model MediaAsset
 *
 */
export type MediaAssetModel = runtime.Types.Result.DefaultSelection<Prisma.$MediaAssetPayload>;
export type AggregateMediaAsset = {
    _count: MediaAssetCountAggregateOutputType | null;
    _avg: MediaAssetAvgAggregateOutputType | null;
    _sum: MediaAssetSumAggregateOutputType | null;
    _min: MediaAssetMinAggregateOutputType | null;
    _max: MediaAssetMaxAggregateOutputType | null;
};
export type MediaAssetAvgAggregateOutputType = {
    id: number | null;
    sizeBytes: number | null;
    width: number | null;
    height: number | null;
};
export type MediaAssetSumAggregateOutputType = {
    id: number | null;
    sizeBytes: number | null;
    width: number | null;
    height: number | null;
};
export type MediaAssetMinAggregateOutputType = {
    id: number | null;
    objectKey: string | null;
    storage: $Enums.MediaStorage | null;
    mimeType: string | null;
    sizeBytes: number | null;
    width: number | null;
    height: number | null;
    altText: string | null;
    kind: $Enums.MediaKind | null;
    createdAt: Date | null;
};
export type MediaAssetMaxAggregateOutputType = {
    id: number | null;
    objectKey: string | null;
    storage: $Enums.MediaStorage | null;
    mimeType: string | null;
    sizeBytes: number | null;
    width: number | null;
    height: number | null;
    altText: string | null;
    kind: $Enums.MediaKind | null;
    createdAt: Date | null;
};
export type MediaAssetCountAggregateOutputType = {
    id: number;
    objectKey: number;
    storage: number;
    mimeType: number;
    sizeBytes: number;
    width: number;
    height: number;
    altText: number;
    kind: number;
    palette: number;
    createdAt: number;
    _all: number;
};
export type MediaAssetAvgAggregateInputType = {
    id?: true;
    sizeBytes?: true;
    width?: true;
    height?: true;
};
export type MediaAssetSumAggregateInputType = {
    id?: true;
    sizeBytes?: true;
    width?: true;
    height?: true;
};
export type MediaAssetMinAggregateInputType = {
    id?: true;
    objectKey?: true;
    storage?: true;
    mimeType?: true;
    sizeBytes?: true;
    width?: true;
    height?: true;
    altText?: true;
    kind?: true;
    createdAt?: true;
};
export type MediaAssetMaxAggregateInputType = {
    id?: true;
    objectKey?: true;
    storage?: true;
    mimeType?: true;
    sizeBytes?: true;
    width?: true;
    height?: true;
    altText?: true;
    kind?: true;
    createdAt?: true;
};
export type MediaAssetCountAggregateInputType = {
    id?: true;
    objectKey?: true;
    storage?: true;
    mimeType?: true;
    sizeBytes?: true;
    width?: true;
    height?: true;
    altText?: true;
    kind?: true;
    palette?: true;
    createdAt?: true;
    _all?: true;
};
export type MediaAssetAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaAsset to aggregate.
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAssets to fetch.
     */
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput | Prisma.MediaAssetOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MediaAssetWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAssets from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAssets.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MediaAssets
    **/
    _count?: true | MediaAssetCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MediaAssetAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MediaAssetSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MediaAssetMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MediaAssetMaxAggregateInputType;
};
export type GetMediaAssetAggregateType<T extends MediaAssetAggregateArgs> = {
    [P in keyof T & keyof AggregateMediaAsset]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMediaAsset[P]> : Prisma.GetScalarType<T[P], AggregateMediaAsset[P]>;
};
export type MediaAssetGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaAssetWhereInput;
    orderBy?: Prisma.MediaAssetOrderByWithAggregationInput | Prisma.MediaAssetOrderByWithAggregationInput[];
    by: Prisma.MediaAssetScalarFieldEnum[] | Prisma.MediaAssetScalarFieldEnum;
    having?: Prisma.MediaAssetScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MediaAssetCountAggregateInputType | true;
    _avg?: MediaAssetAvgAggregateInputType;
    _sum?: MediaAssetSumAggregateInputType;
    _min?: MediaAssetMinAggregateInputType;
    _max?: MediaAssetMaxAggregateInputType;
};
export type MediaAssetGroupByOutputType = {
    id: number;
    objectKey: string;
    storage: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width: number | null;
    height: number | null;
    altText: string | null;
    kind: $Enums.MediaKind;
    palette: runtime.JsonValue | null;
    createdAt: Date;
    _count: MediaAssetCountAggregateOutputType | null;
    _avg: MediaAssetAvgAggregateOutputType | null;
    _sum: MediaAssetSumAggregateOutputType | null;
    _min: MediaAssetMinAggregateOutputType | null;
    _max: MediaAssetMaxAggregateOutputType | null;
};
export type GetMediaAssetGroupByPayload<T extends MediaAssetGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MediaAssetGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MediaAssetGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MediaAssetGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MediaAssetGroupByOutputType[P]>;
}>>;
export type MediaAssetWhereInput = {
    AND?: Prisma.MediaAssetWhereInput | Prisma.MediaAssetWhereInput[];
    OR?: Prisma.MediaAssetWhereInput[];
    NOT?: Prisma.MediaAssetWhereInput | Prisma.MediaAssetWhereInput[];
    id?: Prisma.IntFilter<"MediaAsset"> | number;
    objectKey?: Prisma.StringFilter<"MediaAsset"> | string;
    storage?: Prisma.EnumMediaStorageFilter<"MediaAsset"> | $Enums.MediaStorage;
    mimeType?: Prisma.StringFilter<"MediaAsset"> | string;
    sizeBytes?: Prisma.IntFilter<"MediaAsset"> | number;
    width?: Prisma.IntNullableFilter<"MediaAsset"> | number | null;
    height?: Prisma.IntNullableFilter<"MediaAsset"> | number | null;
    altText?: Prisma.StringNullableFilter<"MediaAsset"> | string | null;
    kind?: Prisma.EnumMediaKindFilter<"MediaAsset"> | $Enums.MediaKind;
    palette?: Prisma.JsonNullableFilter<"MediaAsset">;
    createdAt?: Prisma.DateTimeFilter<"MediaAsset"> | Date | string;
    content?: Prisma.XOR<Prisma.MediaContentNullableScalarRelationFilter, Prisma.MediaContentWhereInput> | null;
    siteProfileAvatar?: Prisma.SiteProfileListRelationFilter;
    articleCovers?: Prisma.ArticleListRelationFilter;
    bookCovers?: Prisma.BookListRelationFilter;
    gameCovers?: Prisma.GameListRelationFilter;
    photoOriginals?: Prisma.PhotoListRelationFilter;
    photoThumbnails?: Prisma.PhotoListRelationFilter;
    skillIcons?: Prisma.SkillListRelationFilter;
    skillDarkIcons?: Prisma.SkillListRelationFilter;
    socialIcons?: Prisma.SocialLinkListRelationFilter;
    socialDarkIcons?: Prisma.SocialLinkListRelationFilter;
};
export type MediaAssetOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    objectKey?: Prisma.SortOrder;
    storage?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrderInput | Prisma.SortOrder;
    height?: Prisma.SortOrderInput | Prisma.SortOrder;
    altText?: Prisma.SortOrderInput | Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    palette?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    content?: Prisma.MediaContentOrderByWithRelationInput;
    siteProfileAvatar?: Prisma.SiteProfileOrderByRelationAggregateInput;
    articleCovers?: Prisma.ArticleOrderByRelationAggregateInput;
    bookCovers?: Prisma.BookOrderByRelationAggregateInput;
    gameCovers?: Prisma.GameOrderByRelationAggregateInput;
    photoOriginals?: Prisma.PhotoOrderByRelationAggregateInput;
    photoThumbnails?: Prisma.PhotoOrderByRelationAggregateInput;
    skillIcons?: Prisma.SkillOrderByRelationAggregateInput;
    skillDarkIcons?: Prisma.SkillOrderByRelationAggregateInput;
    socialIcons?: Prisma.SocialLinkOrderByRelationAggregateInput;
    socialDarkIcons?: Prisma.SocialLinkOrderByRelationAggregateInput;
};
export type MediaAssetWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    objectKey?: string;
    AND?: Prisma.MediaAssetWhereInput | Prisma.MediaAssetWhereInput[];
    OR?: Prisma.MediaAssetWhereInput[];
    NOT?: Prisma.MediaAssetWhereInput | Prisma.MediaAssetWhereInput[];
    storage?: Prisma.EnumMediaStorageFilter<"MediaAsset"> | $Enums.MediaStorage;
    mimeType?: Prisma.StringFilter<"MediaAsset"> | string;
    sizeBytes?: Prisma.IntFilter<"MediaAsset"> | number;
    width?: Prisma.IntNullableFilter<"MediaAsset"> | number | null;
    height?: Prisma.IntNullableFilter<"MediaAsset"> | number | null;
    altText?: Prisma.StringNullableFilter<"MediaAsset"> | string | null;
    kind?: Prisma.EnumMediaKindFilter<"MediaAsset"> | $Enums.MediaKind;
    palette?: Prisma.JsonNullableFilter<"MediaAsset">;
    createdAt?: Prisma.DateTimeFilter<"MediaAsset"> | Date | string;
    content?: Prisma.XOR<Prisma.MediaContentNullableScalarRelationFilter, Prisma.MediaContentWhereInput> | null;
    siteProfileAvatar?: Prisma.SiteProfileListRelationFilter;
    articleCovers?: Prisma.ArticleListRelationFilter;
    bookCovers?: Prisma.BookListRelationFilter;
    gameCovers?: Prisma.GameListRelationFilter;
    photoOriginals?: Prisma.PhotoListRelationFilter;
    photoThumbnails?: Prisma.PhotoListRelationFilter;
    skillIcons?: Prisma.SkillListRelationFilter;
    skillDarkIcons?: Prisma.SkillListRelationFilter;
    socialIcons?: Prisma.SocialLinkListRelationFilter;
    socialDarkIcons?: Prisma.SocialLinkListRelationFilter;
}, "id" | "objectKey">;
export type MediaAssetOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    objectKey?: Prisma.SortOrder;
    storage?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrderInput | Prisma.SortOrder;
    height?: Prisma.SortOrderInput | Prisma.SortOrder;
    altText?: Prisma.SortOrderInput | Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    palette?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.MediaAssetCountOrderByAggregateInput;
    _avg?: Prisma.MediaAssetAvgOrderByAggregateInput;
    _max?: Prisma.MediaAssetMaxOrderByAggregateInput;
    _min?: Prisma.MediaAssetMinOrderByAggregateInput;
    _sum?: Prisma.MediaAssetSumOrderByAggregateInput;
};
export type MediaAssetScalarWhereWithAggregatesInput = {
    AND?: Prisma.MediaAssetScalarWhereWithAggregatesInput | Prisma.MediaAssetScalarWhereWithAggregatesInput[];
    OR?: Prisma.MediaAssetScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MediaAssetScalarWhereWithAggregatesInput | Prisma.MediaAssetScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"MediaAsset"> | number;
    objectKey?: Prisma.StringWithAggregatesFilter<"MediaAsset"> | string;
    storage?: Prisma.EnumMediaStorageWithAggregatesFilter<"MediaAsset"> | $Enums.MediaStorage;
    mimeType?: Prisma.StringWithAggregatesFilter<"MediaAsset"> | string;
    sizeBytes?: Prisma.IntWithAggregatesFilter<"MediaAsset"> | number;
    width?: Prisma.IntNullableWithAggregatesFilter<"MediaAsset"> | number | null;
    height?: Prisma.IntNullableWithAggregatesFilter<"MediaAsset"> | number | null;
    altText?: Prisma.StringNullableWithAggregatesFilter<"MediaAsset"> | string | null;
    kind?: Prisma.EnumMediaKindWithAggregatesFilter<"MediaAsset"> | $Enums.MediaKind;
    palette?: Prisma.JsonNullableWithAggregatesFilter<"MediaAsset">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MediaAsset"> | Date | string;
};
export type MediaAssetCreateInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUpdateInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateManyInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type MediaAssetUpdateManyMutationInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAssetUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MediaAssetNullableScalarRelationFilter = {
    is?: Prisma.MediaAssetWhereInput | null;
    isNot?: Prisma.MediaAssetWhereInput | null;
};
export type MediaAssetScalarRelationFilter = {
    is?: Prisma.MediaAssetWhereInput;
    isNot?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    objectKey?: Prisma.SortOrder;
    storage?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrder;
    height?: Prisma.SortOrder;
    altText?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    palette?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAssetAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrder;
    height?: Prisma.SortOrder;
};
export type MediaAssetMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    objectKey?: Prisma.SortOrder;
    storage?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrder;
    height?: Prisma.SortOrder;
    altText?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAssetMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    objectKey?: Prisma.SortOrder;
    storage?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrder;
    height?: Prisma.SortOrder;
    altText?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MediaAssetSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    sizeBytes?: Prisma.SortOrder;
    width?: Prisma.SortOrder;
    height?: Prisma.SortOrder;
};
export type MediaAssetCreateNestedOneWithoutSiteProfileAvatarInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedCreateWithoutSiteProfileAvatarInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSiteProfileAvatarInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneWithoutSiteProfileAvatarNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedCreateWithoutSiteProfileAvatarInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSiteProfileAvatarInput;
    upsert?: Prisma.MediaAssetUpsertWithoutSiteProfileAvatarInput;
    disconnect?: Prisma.MediaAssetWhereInput | boolean;
    delete?: Prisma.MediaAssetWhereInput | boolean;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutSiteProfileAvatarInput, Prisma.MediaAssetUpdateWithoutSiteProfileAvatarInput>, Prisma.MediaAssetUncheckedUpdateWithoutSiteProfileAvatarInput>;
};
export type MediaAssetCreateNestedOneWithoutContentInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutContentInput, Prisma.MediaAssetUncheckedCreateWithoutContentInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutContentInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneRequiredWithoutContentNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutContentInput, Prisma.MediaAssetUncheckedCreateWithoutContentInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutContentInput;
    upsert?: Prisma.MediaAssetUpsertWithoutContentInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutContentInput, Prisma.MediaAssetUpdateWithoutContentInput>, Prisma.MediaAssetUncheckedUpdateWithoutContentInput>;
};
export type EnumMediaStorageFieldUpdateOperationsInput = {
    set?: $Enums.MediaStorage;
};
export type EnumMediaKindFieldUpdateOperationsInput = {
    set?: $Enums.MediaKind;
};
export type MediaAssetCreateNestedOneWithoutArticleCoversInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedCreateWithoutArticleCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutArticleCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneRequiredWithoutArticleCoversNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedCreateWithoutArticleCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutArticleCoversInput;
    upsert?: Prisma.MediaAssetUpsertWithoutArticleCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutArticleCoversInput, Prisma.MediaAssetUpdateWithoutArticleCoversInput>, Prisma.MediaAssetUncheckedUpdateWithoutArticleCoversInput>;
};
export type MediaAssetCreateNestedOneWithoutBookCoversInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutBookCoversInput, Prisma.MediaAssetUncheckedCreateWithoutBookCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutBookCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneRequiredWithoutBookCoversNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutBookCoversInput, Prisma.MediaAssetUncheckedCreateWithoutBookCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutBookCoversInput;
    upsert?: Prisma.MediaAssetUpsertWithoutBookCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutBookCoversInput, Prisma.MediaAssetUpdateWithoutBookCoversInput>, Prisma.MediaAssetUncheckedUpdateWithoutBookCoversInput>;
};
export type MediaAssetCreateNestedOneWithoutGameCoversInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutGameCoversInput, Prisma.MediaAssetUncheckedCreateWithoutGameCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutGameCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneRequiredWithoutGameCoversNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutGameCoversInput, Prisma.MediaAssetUncheckedCreateWithoutGameCoversInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutGameCoversInput;
    upsert?: Prisma.MediaAssetUpsertWithoutGameCoversInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutGameCoversInput, Prisma.MediaAssetUpdateWithoutGameCoversInput>, Prisma.MediaAssetUncheckedUpdateWithoutGameCoversInput>;
};
export type MediaAssetCreateNestedOneWithoutPhotoOriginalsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoOriginalsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutPhotoOriginalsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetCreateNestedOneWithoutPhotoThumbnailsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoThumbnailsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutPhotoThumbnailsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneRequiredWithoutPhotoOriginalsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoOriginalsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutPhotoOriginalsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutPhotoOriginalsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutPhotoOriginalsInput, Prisma.MediaAssetUpdateWithoutPhotoOriginalsInput>, Prisma.MediaAssetUncheckedUpdateWithoutPhotoOriginalsInput>;
};
export type MediaAssetUpdateOneRequiredWithoutPhotoThumbnailsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoThumbnailsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutPhotoThumbnailsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutPhotoThumbnailsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutPhotoThumbnailsInput, Prisma.MediaAssetUpdateWithoutPhotoThumbnailsInput>, Prisma.MediaAssetUncheckedUpdateWithoutPhotoThumbnailsInput>;
};
export type MediaAssetCreateNestedOneWithoutSkillIconsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSkillIconsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetCreateNestedOneWithoutSkillDarkIconsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillDarkIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSkillDarkIconsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneWithoutSkillIconsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSkillIconsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutSkillIconsInput;
    disconnect?: Prisma.MediaAssetWhereInput | boolean;
    delete?: Prisma.MediaAssetWhereInput | boolean;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutSkillIconsInput, Prisma.MediaAssetUpdateWithoutSkillIconsInput>, Prisma.MediaAssetUncheckedUpdateWithoutSkillIconsInput>;
};
export type MediaAssetUpdateOneWithoutSkillDarkIconsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillDarkIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSkillDarkIconsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutSkillDarkIconsInput;
    disconnect?: Prisma.MediaAssetWhereInput | boolean;
    delete?: Prisma.MediaAssetWhereInput | boolean;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutSkillDarkIconsInput, Prisma.MediaAssetUpdateWithoutSkillDarkIconsInput>, Prisma.MediaAssetUncheckedUpdateWithoutSkillDarkIconsInput>;
};
export type MediaAssetCreateNestedOneWithoutSocialIconsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSocialIconsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetCreateNestedOneWithoutSocialDarkIconsInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialDarkIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSocialDarkIconsInput;
    connect?: Prisma.MediaAssetWhereUniqueInput;
};
export type MediaAssetUpdateOneWithoutSocialIconsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSocialIconsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutSocialIconsInput;
    disconnect?: Prisma.MediaAssetWhereInput | boolean;
    delete?: Prisma.MediaAssetWhereInput | boolean;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutSocialIconsInput, Prisma.MediaAssetUpdateWithoutSocialIconsInput>, Prisma.MediaAssetUncheckedUpdateWithoutSocialIconsInput>;
};
export type MediaAssetUpdateOneWithoutSocialDarkIconsNestedInput = {
    create?: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialDarkIconsInput>;
    connectOrCreate?: Prisma.MediaAssetCreateOrConnectWithoutSocialDarkIconsInput;
    upsert?: Prisma.MediaAssetUpsertWithoutSocialDarkIconsInput;
    disconnect?: Prisma.MediaAssetWhereInput | boolean;
    delete?: Prisma.MediaAssetWhereInput | boolean;
    connect?: Prisma.MediaAssetWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaAssetUpdateToOneWithWhereWithoutSocialDarkIconsInput, Prisma.MediaAssetUpdateWithoutSocialDarkIconsInput>, Prisma.MediaAssetUncheckedUpdateWithoutSocialDarkIconsInput>;
};
export type MediaAssetCreateWithoutSiteProfileAvatarInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutSiteProfileAvatarInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutSiteProfileAvatarInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedCreateWithoutSiteProfileAvatarInput>;
};
export type MediaAssetUpsertWithoutSiteProfileAvatarInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedUpdateWithoutSiteProfileAvatarInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedCreateWithoutSiteProfileAvatarInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutSiteProfileAvatarInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSiteProfileAvatarInput, Prisma.MediaAssetUncheckedUpdateWithoutSiteProfileAvatarInput>;
};
export type MediaAssetUpdateWithoutSiteProfileAvatarInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutSiteProfileAvatarInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutContentInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutContentInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutContentInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutContentInput, Prisma.MediaAssetUncheckedCreateWithoutContentInput>;
};
export type MediaAssetUpsertWithoutContentInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutContentInput, Prisma.MediaAssetUncheckedUpdateWithoutContentInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutContentInput, Prisma.MediaAssetUncheckedCreateWithoutContentInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutContentInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutContentInput, Prisma.MediaAssetUncheckedUpdateWithoutContentInput>;
};
export type MediaAssetUpdateWithoutContentInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutContentInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutArticleCoversInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutArticleCoversInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutArticleCoversInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedCreateWithoutArticleCoversInput>;
};
export type MediaAssetUpsertWithoutArticleCoversInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutArticleCoversInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedCreateWithoutArticleCoversInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutArticleCoversInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutArticleCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutArticleCoversInput>;
};
export type MediaAssetUpdateWithoutArticleCoversInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutArticleCoversInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutBookCoversInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutBookCoversInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutBookCoversInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutBookCoversInput, Prisma.MediaAssetUncheckedCreateWithoutBookCoversInput>;
};
export type MediaAssetUpsertWithoutBookCoversInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutBookCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutBookCoversInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutBookCoversInput, Prisma.MediaAssetUncheckedCreateWithoutBookCoversInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutBookCoversInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutBookCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutBookCoversInput>;
};
export type MediaAssetUpdateWithoutBookCoversInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutBookCoversInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutGameCoversInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutGameCoversInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutGameCoversInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutGameCoversInput, Prisma.MediaAssetUncheckedCreateWithoutGameCoversInput>;
};
export type MediaAssetUpsertWithoutGameCoversInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutGameCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutGameCoversInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutGameCoversInput, Prisma.MediaAssetUncheckedCreateWithoutGameCoversInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutGameCoversInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutGameCoversInput, Prisma.MediaAssetUncheckedUpdateWithoutGameCoversInput>;
};
export type MediaAssetUpdateWithoutGameCoversInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutGameCoversInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutPhotoOriginalsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutPhotoOriginalsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutPhotoOriginalsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoOriginalsInput>;
};
export type MediaAssetCreateWithoutPhotoThumbnailsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutPhotoThumbnailsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutPhotoThumbnailsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoThumbnailsInput>;
};
export type MediaAssetUpsertWithoutPhotoOriginalsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedUpdateWithoutPhotoOriginalsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoOriginalsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutPhotoOriginalsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutPhotoOriginalsInput, Prisma.MediaAssetUncheckedUpdateWithoutPhotoOriginalsInput>;
};
export type MediaAssetUpdateWithoutPhotoOriginalsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutPhotoOriginalsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUpsertWithoutPhotoThumbnailsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedUpdateWithoutPhotoThumbnailsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedCreateWithoutPhotoThumbnailsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutPhotoThumbnailsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutPhotoThumbnailsInput, Prisma.MediaAssetUncheckedUpdateWithoutPhotoThumbnailsInput>;
};
export type MediaAssetUpdateWithoutPhotoThumbnailsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutPhotoThumbnailsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutSkillIconsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutSkillIconsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutSkillIconsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillIconsInput>;
};
export type MediaAssetCreateWithoutSkillDarkIconsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutSkillDarkIconsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutSkillDarkIconsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillDarkIconsInput>;
};
export type MediaAssetUpsertWithoutSkillIconsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSkillIconsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillIconsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutSkillIconsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSkillIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSkillIconsInput>;
};
export type MediaAssetUpdateWithoutSkillIconsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutSkillIconsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUpsertWithoutSkillDarkIconsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSkillDarkIconsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSkillDarkIconsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutSkillDarkIconsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSkillDarkIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSkillDarkIconsInput>;
};
export type MediaAssetUpdateWithoutSkillDarkIconsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutSkillDarkIconsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetCreateWithoutSocialIconsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutSocialIconsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutDarkIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutSocialIconsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialIconsInput>;
};
export type MediaAssetCreateWithoutSocialDarkIconsInput = {
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkCreateNestedManyWithoutIconMediaInput;
};
export type MediaAssetUncheckedCreateWithoutSocialDarkIconsInput = {
    id?: number;
    objectKey: string;
    storage?: $Enums.MediaStorage;
    mimeType: string;
    sizeBytes: number;
    width?: number | null;
    height?: number | null;
    altText?: string | null;
    kind: $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    content?: Prisma.MediaContentUncheckedCreateNestedOneWithoutMediaInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput;
    articleCovers?: Prisma.ArticleUncheckedCreateNestedManyWithoutCoverMediaInput;
    bookCovers?: Prisma.BookUncheckedCreateNestedManyWithoutCoverMediaInput;
    gameCovers?: Prisma.GameUncheckedCreateNestedManyWithoutCoverMediaInput;
    photoOriginals?: Prisma.PhotoUncheckedCreateNestedManyWithoutOriginalMediaInput;
    photoThumbnails?: Prisma.PhotoUncheckedCreateNestedManyWithoutThumbnailMediaInput;
    skillIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutIconMediaInput;
    skillDarkIcons?: Prisma.SkillUncheckedCreateNestedManyWithoutDarkIconMediaInput;
    socialIcons?: Prisma.SocialLinkUncheckedCreateNestedManyWithoutIconMediaInput;
};
export type MediaAssetCreateOrConnectWithoutSocialDarkIconsInput = {
    where: Prisma.MediaAssetWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialDarkIconsInput>;
};
export type MediaAssetUpsertWithoutSocialIconsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSocialIconsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialIconsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutSocialIconsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSocialIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSocialIconsInput>;
};
export type MediaAssetUpdateWithoutSocialIconsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutSocialIconsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialDarkIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
};
export type MediaAssetUpsertWithoutSocialDarkIconsInput = {
    update: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSocialDarkIconsInput>;
    create: Prisma.XOR<Prisma.MediaAssetCreateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedCreateWithoutSocialDarkIconsInput>;
    where?: Prisma.MediaAssetWhereInput;
};
export type MediaAssetUpdateToOneWithWhereWithoutSocialDarkIconsInput = {
    where?: Prisma.MediaAssetWhereInput;
    data: Prisma.XOR<Prisma.MediaAssetUpdateWithoutSocialDarkIconsInput, Prisma.MediaAssetUncheckedUpdateWithoutSocialDarkIconsInput>;
};
export type MediaAssetUpdateWithoutSocialDarkIconsInput = {
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUpdateManyWithoutIconMediaNestedInput;
};
export type MediaAssetUncheckedUpdateWithoutSocialDarkIconsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    objectKey?: Prisma.StringFieldUpdateOperationsInput | string;
    storage?: Prisma.EnumMediaStorageFieldUpdateOperationsInput | $Enums.MediaStorage;
    mimeType?: Prisma.StringFieldUpdateOperationsInput | string;
    sizeBytes?: Prisma.IntFieldUpdateOperationsInput | number;
    width?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    height?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    altText?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.EnumMediaKindFieldUpdateOperationsInput | $Enums.MediaKind;
    palette?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    content?: Prisma.MediaContentUncheckedUpdateOneWithoutMediaNestedInput;
    siteProfileAvatar?: Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput;
    articleCovers?: Prisma.ArticleUncheckedUpdateManyWithoutCoverMediaNestedInput;
    bookCovers?: Prisma.BookUncheckedUpdateManyWithoutCoverMediaNestedInput;
    gameCovers?: Prisma.GameUncheckedUpdateManyWithoutCoverMediaNestedInput;
    photoOriginals?: Prisma.PhotoUncheckedUpdateManyWithoutOriginalMediaNestedInput;
    photoThumbnails?: Prisma.PhotoUncheckedUpdateManyWithoutThumbnailMediaNestedInput;
    skillIcons?: Prisma.SkillUncheckedUpdateManyWithoutIconMediaNestedInput;
    skillDarkIcons?: Prisma.SkillUncheckedUpdateManyWithoutDarkIconMediaNestedInput;
    socialIcons?: Prisma.SocialLinkUncheckedUpdateManyWithoutIconMediaNestedInput;
};
/**
 * Count Type MediaAssetCountOutputType
 */
export type MediaAssetCountOutputType = {
    siteProfileAvatar: number;
    articleCovers: number;
    bookCovers: number;
    gameCovers: number;
    photoOriginals: number;
    photoThumbnails: number;
    skillIcons: number;
    skillDarkIcons: number;
    socialIcons: number;
    socialDarkIcons: number;
};
export type MediaAssetCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    siteProfileAvatar?: boolean | MediaAssetCountOutputTypeCountSiteProfileAvatarArgs;
    articleCovers?: boolean | MediaAssetCountOutputTypeCountArticleCoversArgs;
    bookCovers?: boolean | MediaAssetCountOutputTypeCountBookCoversArgs;
    gameCovers?: boolean | MediaAssetCountOutputTypeCountGameCoversArgs;
    photoOriginals?: boolean | MediaAssetCountOutputTypeCountPhotoOriginalsArgs;
    photoThumbnails?: boolean | MediaAssetCountOutputTypeCountPhotoThumbnailsArgs;
    skillIcons?: boolean | MediaAssetCountOutputTypeCountSkillIconsArgs;
    skillDarkIcons?: boolean | MediaAssetCountOutputTypeCountSkillDarkIconsArgs;
    socialIcons?: boolean | MediaAssetCountOutputTypeCountSocialIconsArgs;
    socialDarkIcons?: boolean | MediaAssetCountOutputTypeCountSocialDarkIconsArgs;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAssetCountOutputType
     */
    select?: Prisma.MediaAssetCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountSiteProfileAvatarArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SiteProfileWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountArticleCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ArticleWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountBookCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountGameCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GameWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountPhotoOriginalsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PhotoWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountPhotoThumbnailsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PhotoWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountSkillIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SkillWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountSkillDarkIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SkillWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountSocialIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SocialLinkWhereInput;
};
/**
 * MediaAssetCountOutputType without action
 */
export type MediaAssetCountOutputTypeCountSocialDarkIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SocialLinkWhereInput;
};
export type MediaAssetSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    objectKey?: boolean;
    storage?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    width?: boolean;
    height?: boolean;
    altText?: boolean;
    kind?: boolean;
    palette?: boolean;
    createdAt?: boolean;
    content?: boolean | Prisma.MediaAsset$contentArgs<ExtArgs>;
    siteProfileAvatar?: boolean | Prisma.MediaAsset$siteProfileAvatarArgs<ExtArgs>;
    articleCovers?: boolean | Prisma.MediaAsset$articleCoversArgs<ExtArgs>;
    bookCovers?: boolean | Prisma.MediaAsset$bookCoversArgs<ExtArgs>;
    gameCovers?: boolean | Prisma.MediaAsset$gameCoversArgs<ExtArgs>;
    photoOriginals?: boolean | Prisma.MediaAsset$photoOriginalsArgs<ExtArgs>;
    photoThumbnails?: boolean | Prisma.MediaAsset$photoThumbnailsArgs<ExtArgs>;
    skillIcons?: boolean | Prisma.MediaAsset$skillIconsArgs<ExtArgs>;
    skillDarkIcons?: boolean | Prisma.MediaAsset$skillDarkIconsArgs<ExtArgs>;
    socialIcons?: boolean | Prisma.MediaAsset$socialIconsArgs<ExtArgs>;
    socialDarkIcons?: boolean | Prisma.MediaAsset$socialDarkIconsArgs<ExtArgs>;
    _count?: boolean | Prisma.MediaAssetCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mediaAsset"]>;
export type MediaAssetSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    objectKey?: boolean;
    storage?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    width?: boolean;
    height?: boolean;
    altText?: boolean;
    kind?: boolean;
    palette?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["mediaAsset"]>;
export type MediaAssetSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    objectKey?: boolean;
    storage?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    width?: boolean;
    height?: boolean;
    altText?: boolean;
    kind?: boolean;
    palette?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["mediaAsset"]>;
export type MediaAssetSelectScalar = {
    id?: boolean;
    objectKey?: boolean;
    storage?: boolean;
    mimeType?: boolean;
    sizeBytes?: boolean;
    width?: boolean;
    height?: boolean;
    altText?: boolean;
    kind?: boolean;
    palette?: boolean;
    createdAt?: boolean;
};
export type MediaAssetOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "objectKey" | "storage" | "mimeType" | "sizeBytes" | "width" | "height" | "altText" | "kind" | "palette" | "createdAt", ExtArgs["result"]["mediaAsset"]>;
export type MediaAssetInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    content?: boolean | Prisma.MediaAsset$contentArgs<ExtArgs>;
    siteProfileAvatar?: boolean | Prisma.MediaAsset$siteProfileAvatarArgs<ExtArgs>;
    articleCovers?: boolean | Prisma.MediaAsset$articleCoversArgs<ExtArgs>;
    bookCovers?: boolean | Prisma.MediaAsset$bookCoversArgs<ExtArgs>;
    gameCovers?: boolean | Prisma.MediaAsset$gameCoversArgs<ExtArgs>;
    photoOriginals?: boolean | Prisma.MediaAsset$photoOriginalsArgs<ExtArgs>;
    photoThumbnails?: boolean | Prisma.MediaAsset$photoThumbnailsArgs<ExtArgs>;
    skillIcons?: boolean | Prisma.MediaAsset$skillIconsArgs<ExtArgs>;
    skillDarkIcons?: boolean | Prisma.MediaAsset$skillDarkIconsArgs<ExtArgs>;
    socialIcons?: boolean | Prisma.MediaAsset$socialIconsArgs<ExtArgs>;
    socialDarkIcons?: boolean | Prisma.MediaAsset$socialDarkIconsArgs<ExtArgs>;
    _count?: boolean | Prisma.MediaAssetCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MediaAssetIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MediaAssetIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MediaAssetPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MediaAsset";
    objects: {
        content: Prisma.$MediaContentPayload<ExtArgs> | null;
        siteProfileAvatar: Prisma.$SiteProfilePayload<ExtArgs>[];
        articleCovers: Prisma.$ArticlePayload<ExtArgs>[];
        bookCovers: Prisma.$BookPayload<ExtArgs>[];
        gameCovers: Prisma.$GamePayload<ExtArgs>[];
        photoOriginals: Prisma.$PhotoPayload<ExtArgs>[];
        photoThumbnails: Prisma.$PhotoPayload<ExtArgs>[];
        skillIcons: Prisma.$SkillPayload<ExtArgs>[];
        skillDarkIcons: Prisma.$SkillPayload<ExtArgs>[];
        socialIcons: Prisma.$SocialLinkPayload<ExtArgs>[];
        socialDarkIcons: Prisma.$SocialLinkPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        objectKey: string;
        storage: $Enums.MediaStorage;
        mimeType: string;
        sizeBytes: number;
        width: number | null;
        height: number | null;
        altText: string | null;
        kind: $Enums.MediaKind;
        /**
         * Neutral colours sampled at upload ({ dominant, average, accent } as #rrggbb); null until backfilled.
         */
        palette: runtime.JsonValue | null;
        createdAt: Date;
    }, ExtArgs["result"]["mediaAsset"]>;
    composites: {};
};
export type MediaAssetGetPayload<S extends boolean | null | undefined | MediaAssetDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload, S>;
export type MediaAssetCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MediaAssetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MediaAssetCountAggregateInputType | true;
};
export interface MediaAssetDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MediaAsset'];
        meta: {
            name: 'MediaAsset';
        };
    };
    /**
     * Find zero or one MediaAsset that matches the filter.
     * @param {MediaAssetFindUniqueArgs} args - Arguments to find a MediaAsset
     * @example
     * // Get one MediaAsset
     * const mediaAsset = await prisma.mediaAsset.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MediaAssetFindUniqueArgs>(args: Prisma.SelectSubset<T, MediaAssetFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MediaAsset that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MediaAssetFindUniqueOrThrowArgs} args - Arguments to find a MediaAsset
     * @example
     * // Get one MediaAsset
     * const mediaAsset = await prisma.mediaAsset.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MediaAssetFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MediaAssetFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaAsset that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetFindFirstArgs} args - Arguments to find a MediaAsset
     * @example
     * // Get one MediaAsset
     * const mediaAsset = await prisma.mediaAsset.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MediaAssetFindFirstArgs>(args?: Prisma.SelectSubset<T, MediaAssetFindFirstArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaAsset that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetFindFirstOrThrowArgs} args - Arguments to find a MediaAsset
     * @example
     * // Get one MediaAsset
     * const mediaAsset = await prisma.mediaAsset.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MediaAssetFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MediaAssetFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MediaAssets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MediaAssets
     * const mediaAssets = await prisma.mediaAsset.findMany()
     *
     * // Get first 10 MediaAssets
     * const mediaAssets = await prisma.mediaAsset.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const mediaAssetWithIdOnly = await prisma.mediaAsset.findMany({ select: { id: true } })
     *
     */
    findMany<T extends MediaAssetFindManyArgs>(args?: Prisma.SelectSubset<T, MediaAssetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MediaAsset.
     * @param {MediaAssetCreateArgs} args - Arguments to create a MediaAsset.
     * @example
     * // Create one MediaAsset
     * const MediaAsset = await prisma.mediaAsset.create({
     *   data: {
     *     // ... data to create a MediaAsset
     *   }
     * })
     *
     */
    create<T extends MediaAssetCreateArgs>(args: Prisma.SelectSubset<T, MediaAssetCreateArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MediaAssets.
     * @param {MediaAssetCreateManyArgs} args - Arguments to create many MediaAssets.
     * @example
     * // Create many MediaAssets
     * const mediaAsset = await prisma.mediaAsset.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MediaAssetCreateManyArgs>(args?: Prisma.SelectSubset<T, MediaAssetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MediaAssets and returns the data saved in the database.
     * @param {MediaAssetCreateManyAndReturnArgs} args - Arguments to create many MediaAssets.
     * @example
     * // Create many MediaAssets
     * const mediaAsset = await prisma.mediaAsset.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MediaAssets and only return the `id`
     * const mediaAssetWithIdOnly = await prisma.mediaAsset.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MediaAssetCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MediaAssetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MediaAsset.
     * @param {MediaAssetDeleteArgs} args - Arguments to delete one MediaAsset.
     * @example
     * // Delete one MediaAsset
     * const MediaAsset = await prisma.mediaAsset.delete({
     *   where: {
     *     // ... filter to delete one MediaAsset
     *   }
     * })
     *
     */
    delete<T extends MediaAssetDeleteArgs>(args: Prisma.SelectSubset<T, MediaAssetDeleteArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MediaAsset.
     * @param {MediaAssetUpdateArgs} args - Arguments to update one MediaAsset.
     * @example
     * // Update one MediaAsset
     * const mediaAsset = await prisma.mediaAsset.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MediaAssetUpdateArgs>(args: Prisma.SelectSubset<T, MediaAssetUpdateArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MediaAssets.
     * @param {MediaAssetDeleteManyArgs} args - Arguments to filter MediaAssets to delete.
     * @example
     * // Delete a few MediaAssets
     * const { count } = await prisma.mediaAsset.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MediaAssetDeleteManyArgs>(args?: Prisma.SelectSubset<T, MediaAssetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MediaAssets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MediaAssets
     * const mediaAsset = await prisma.mediaAsset.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MediaAssetUpdateManyArgs>(args: Prisma.SelectSubset<T, MediaAssetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MediaAssets and returns the data updated in the database.
     * @param {MediaAssetUpdateManyAndReturnArgs} args - Arguments to update many MediaAssets.
     * @example
     * // Update many MediaAssets
     * const mediaAsset = await prisma.mediaAsset.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MediaAssets and only return the `id`
     * const mediaAssetWithIdOnly = await prisma.mediaAsset.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends MediaAssetUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MediaAssetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MediaAsset.
     * @param {MediaAssetUpsertArgs} args - Arguments to update or create a MediaAsset.
     * @example
     * // Update or create a MediaAsset
     * const mediaAsset = await prisma.mediaAsset.upsert({
     *   create: {
     *     // ... data to create a MediaAsset
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MediaAsset we want to update
     *   }
     * })
     */
    upsert<T extends MediaAssetUpsertArgs>(args: Prisma.SelectSubset<T, MediaAssetUpsertArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MediaAssets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetCountArgs} args - Arguments to filter MediaAssets to count.
     * @example
     * // Count the number of MediaAssets
     * const count = await prisma.mediaAsset.count({
     *   where: {
     *     // ... the filter for the MediaAssets we want to count
     *   }
     * })
    **/
    count<T extends MediaAssetCountArgs>(args?: Prisma.Subset<T, MediaAssetCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MediaAssetCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MediaAsset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MediaAssetAggregateArgs>(args: Prisma.Subset<T, MediaAssetAggregateArgs>): Prisma.PrismaPromise<GetMediaAssetAggregateType<T>>;
    /**
     * Group by MediaAsset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAssetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends MediaAssetGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MediaAssetGroupByArgs['orderBy'];
    } : {
        orderBy?: MediaAssetGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MediaAssetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediaAssetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MediaAsset model
     */
    readonly fields: MediaAssetFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MediaAsset.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MediaAssetClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    content<T extends Prisma.MediaAsset$contentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$contentArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    siteProfileAvatar<T extends Prisma.MediaAsset$siteProfileAvatarArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$siteProfileAvatarArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    articleCovers<T extends Prisma.MediaAsset$articleCoversArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$articleCoversArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    bookCovers<T extends Prisma.MediaAsset$bookCoversArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$bookCoversArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    gameCovers<T extends Prisma.MediaAsset$gameCoversArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$gameCoversArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    photoOriginals<T extends Prisma.MediaAsset$photoOriginalsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$photoOriginalsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    photoThumbnails<T extends Prisma.MediaAsset$photoThumbnailsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$photoThumbnailsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PhotoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    skillIcons<T extends Prisma.MediaAsset$skillIconsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$skillIconsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    skillDarkIcons<T extends Prisma.MediaAsset$skillDarkIconsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$skillDarkIconsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    socialIcons<T extends Prisma.MediaAsset$socialIconsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$socialIconsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SocialLinkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    socialDarkIcons<T extends Prisma.MediaAsset$socialDarkIconsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAsset$socialDarkIconsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SocialLinkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the MediaAsset model
 */
export interface MediaAssetFieldRefs {
    readonly id: Prisma.FieldRef<"MediaAsset", 'Int'>;
    readonly objectKey: Prisma.FieldRef<"MediaAsset", 'String'>;
    readonly storage: Prisma.FieldRef<"MediaAsset", 'MediaStorage'>;
    readonly mimeType: Prisma.FieldRef<"MediaAsset", 'String'>;
    readonly sizeBytes: Prisma.FieldRef<"MediaAsset", 'Int'>;
    readonly width: Prisma.FieldRef<"MediaAsset", 'Int'>;
    readonly height: Prisma.FieldRef<"MediaAsset", 'Int'>;
    readonly altText: Prisma.FieldRef<"MediaAsset", 'String'>;
    readonly kind: Prisma.FieldRef<"MediaAsset", 'MediaKind'>;
    readonly palette: Prisma.FieldRef<"MediaAsset", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"MediaAsset", 'DateTime'>;
}
/**
 * MediaAsset findUnique
 */
export type MediaAssetFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter, which MediaAsset to fetch.
     */
    where: Prisma.MediaAssetWhereUniqueInput;
};
/**
 * MediaAsset findUniqueOrThrow
 */
export type MediaAssetFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter, which MediaAsset to fetch.
     */
    where: Prisma.MediaAssetWhereUniqueInput;
};
/**
 * MediaAsset findFirst
 */
export type MediaAssetFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter, which MediaAsset to fetch.
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAssets to fetch.
     */
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput | Prisma.MediaAssetOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaAssets.
     */
    cursor?: Prisma.MediaAssetWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAssets from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAssets.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAssets.
     */
    distinct?: Prisma.MediaAssetScalarFieldEnum | Prisma.MediaAssetScalarFieldEnum[];
};
/**
 * MediaAsset findFirstOrThrow
 */
export type MediaAssetFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter, which MediaAsset to fetch.
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAssets to fetch.
     */
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput | Prisma.MediaAssetOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaAssets.
     */
    cursor?: Prisma.MediaAssetWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAssets from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAssets.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAssets.
     */
    distinct?: Prisma.MediaAssetScalarFieldEnum | Prisma.MediaAssetScalarFieldEnum[];
};
/**
 * MediaAsset findMany
 */
export type MediaAssetFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter, which MediaAssets to fetch.
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaAssets to fetch.
     */
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput | Prisma.MediaAssetOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MediaAssets.
     */
    cursor?: Prisma.MediaAssetWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaAssets from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaAssets.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaAssets.
     */
    distinct?: Prisma.MediaAssetScalarFieldEnum | Prisma.MediaAssetScalarFieldEnum[];
};
/**
 * MediaAsset create
 */
export type MediaAssetCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * The data needed to create a MediaAsset.
     */
    data: Prisma.XOR<Prisma.MediaAssetCreateInput, Prisma.MediaAssetUncheckedCreateInput>;
};
/**
 * MediaAsset createMany
 */
export type MediaAssetCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MediaAssets.
     */
    data: Prisma.MediaAssetCreateManyInput | Prisma.MediaAssetCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MediaAsset createManyAndReturn
 */
export type MediaAssetCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * The data used to create many MediaAssets.
     */
    data: Prisma.MediaAssetCreateManyInput | Prisma.MediaAssetCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MediaAsset update
 */
export type MediaAssetUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * The data needed to update a MediaAsset.
     */
    data: Prisma.XOR<Prisma.MediaAssetUpdateInput, Prisma.MediaAssetUncheckedUpdateInput>;
    /**
     * Choose, which MediaAsset to update.
     */
    where: Prisma.MediaAssetWhereUniqueInput;
};
/**
 * MediaAsset updateMany
 */
export type MediaAssetUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MediaAssets.
     */
    data: Prisma.XOR<Prisma.MediaAssetUpdateManyMutationInput, Prisma.MediaAssetUncheckedUpdateManyInput>;
    /**
     * Filter which MediaAssets to update
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * Limit how many MediaAssets to update.
     */
    limit?: number;
};
/**
 * MediaAsset updateManyAndReturn
 */
export type MediaAssetUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * The data used to update MediaAssets.
     */
    data: Prisma.XOR<Prisma.MediaAssetUpdateManyMutationInput, Prisma.MediaAssetUncheckedUpdateManyInput>;
    /**
     * Filter which MediaAssets to update
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * Limit how many MediaAssets to update.
     */
    limit?: number;
};
/**
 * MediaAsset upsert
 */
export type MediaAssetUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * The filter to search for the MediaAsset to update in case it exists.
     */
    where: Prisma.MediaAssetWhereUniqueInput;
    /**
     * In case the MediaAsset found by the `where` argument doesn't exist, create a new MediaAsset with this data.
     */
    create: Prisma.XOR<Prisma.MediaAssetCreateInput, Prisma.MediaAssetUncheckedCreateInput>;
    /**
     * In case the MediaAsset was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MediaAssetUpdateInput, Prisma.MediaAssetUncheckedUpdateInput>;
};
/**
 * MediaAsset delete
 */
export type MediaAssetDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
    /**
     * Filter which MediaAsset to delete.
     */
    where: Prisma.MediaAssetWhereUniqueInput;
};
/**
 * MediaAsset deleteMany
 */
export type MediaAssetDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaAssets to delete
     */
    where?: Prisma.MediaAssetWhereInput;
    /**
     * Limit how many MediaAssets to delete.
     */
    limit?: number;
};
/**
 * MediaAsset.content
 */
export type MediaAsset$contentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaContent
     */
    select?: Prisma.MediaContentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaContent
     */
    omit?: Prisma.MediaContentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaContentInclude<ExtArgs> | null;
    where?: Prisma.MediaContentWhereInput;
};
/**
 * MediaAsset.siteProfileAvatar
 */
export type MediaAsset$siteProfileAvatarArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SiteProfile
     */
    select?: Prisma.SiteProfileSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SiteProfile
     */
    omit?: Prisma.SiteProfileOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SiteProfileInclude<ExtArgs> | null;
    where?: Prisma.SiteProfileWhereInput;
    orderBy?: Prisma.SiteProfileOrderByWithRelationInput | Prisma.SiteProfileOrderByWithRelationInput[];
    cursor?: Prisma.SiteProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SiteProfileScalarFieldEnum | Prisma.SiteProfileScalarFieldEnum[];
};
/**
 * MediaAsset.articleCovers
 */
export type MediaAsset$articleCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: Prisma.ArticleSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Article
     */
    omit?: Prisma.ArticleOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ArticleInclude<ExtArgs> | null;
    where?: Prisma.ArticleWhereInput;
    orderBy?: Prisma.ArticleOrderByWithRelationInput | Prisma.ArticleOrderByWithRelationInput[];
    cursor?: Prisma.ArticleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ArticleScalarFieldEnum | Prisma.ArticleScalarFieldEnum[];
};
/**
 * MediaAsset.bookCovers
 */
export type MediaAsset$bookCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Book
     */
    select?: Prisma.BookSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Book
     */
    omit?: Prisma.BookOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookInclude<ExtArgs> | null;
    where?: Prisma.BookWhereInput;
    orderBy?: Prisma.BookOrderByWithRelationInput | Prisma.BookOrderByWithRelationInput[];
    cursor?: Prisma.BookWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookScalarFieldEnum | Prisma.BookScalarFieldEnum[];
};
/**
 * MediaAsset.gameCovers
 */
export type MediaAsset$gameCoversArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Game
     */
    select?: Prisma.GameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Game
     */
    omit?: Prisma.GameOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.GameInclude<ExtArgs> | null;
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithRelationInput | Prisma.GameOrderByWithRelationInput[];
    cursor?: Prisma.GameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GameScalarFieldEnum | Prisma.GameScalarFieldEnum[];
};
/**
 * MediaAsset.photoOriginals
 */
export type MediaAsset$photoOriginalsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: Prisma.PhotoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Photo
     */
    omit?: Prisma.PhotoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PhotoInclude<ExtArgs> | null;
    where?: Prisma.PhotoWhereInput;
    orderBy?: Prisma.PhotoOrderByWithRelationInput | Prisma.PhotoOrderByWithRelationInput[];
    cursor?: Prisma.PhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PhotoScalarFieldEnum | Prisma.PhotoScalarFieldEnum[];
};
/**
 * MediaAsset.photoThumbnails
 */
export type MediaAsset$photoThumbnailsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Photo
     */
    select?: Prisma.PhotoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Photo
     */
    omit?: Prisma.PhotoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PhotoInclude<ExtArgs> | null;
    where?: Prisma.PhotoWhereInput;
    orderBy?: Prisma.PhotoOrderByWithRelationInput | Prisma.PhotoOrderByWithRelationInput[];
    cursor?: Prisma.PhotoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PhotoScalarFieldEnum | Prisma.PhotoScalarFieldEnum[];
};
/**
 * MediaAsset.skillIcons
 */
export type MediaAsset$skillIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Skill
     */
    select?: Prisma.SkillSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Skill
     */
    omit?: Prisma.SkillOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SkillInclude<ExtArgs> | null;
    where?: Prisma.SkillWhereInput;
    orderBy?: Prisma.SkillOrderByWithRelationInput | Prisma.SkillOrderByWithRelationInput[];
    cursor?: Prisma.SkillWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SkillScalarFieldEnum | Prisma.SkillScalarFieldEnum[];
};
/**
 * MediaAsset.skillDarkIcons
 */
export type MediaAsset$skillDarkIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Skill
     */
    select?: Prisma.SkillSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Skill
     */
    omit?: Prisma.SkillOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SkillInclude<ExtArgs> | null;
    where?: Prisma.SkillWhereInput;
    orderBy?: Prisma.SkillOrderByWithRelationInput | Prisma.SkillOrderByWithRelationInput[];
    cursor?: Prisma.SkillWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SkillScalarFieldEnum | Prisma.SkillScalarFieldEnum[];
};
/**
 * MediaAsset.socialIcons
 */
export type MediaAsset$socialIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialLink
     */
    select?: Prisma.SocialLinkSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SocialLink
     */
    omit?: Prisma.SocialLinkOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SocialLinkInclude<ExtArgs> | null;
    where?: Prisma.SocialLinkWhereInput;
    orderBy?: Prisma.SocialLinkOrderByWithRelationInput | Prisma.SocialLinkOrderByWithRelationInput[];
    cursor?: Prisma.SocialLinkWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SocialLinkScalarFieldEnum | Prisma.SocialLinkScalarFieldEnum[];
};
/**
 * MediaAsset.socialDarkIcons
 */
export type MediaAsset$socialDarkIconsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SocialLink
     */
    select?: Prisma.SocialLinkSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SocialLink
     */
    omit?: Prisma.SocialLinkOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SocialLinkInclude<ExtArgs> | null;
    where?: Prisma.SocialLinkWhereInput;
    orderBy?: Prisma.SocialLinkOrderByWithRelationInput | Prisma.SocialLinkOrderByWithRelationInput[];
    cursor?: Prisma.SocialLinkWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SocialLinkScalarFieldEnum | Prisma.SocialLinkScalarFieldEnum[];
};
/**
 * MediaAsset without action
 */
export type MediaAssetDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaAsset
     */
    select?: Prisma.MediaAssetSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaAsset
     */
    omit?: Prisma.MediaAssetOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaAssetInclude<ExtArgs> | null;
};
//# sourceMappingURL=MediaAsset.d.ts.map