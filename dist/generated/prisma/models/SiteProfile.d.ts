import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model SiteProfile
 *
 */
export type SiteProfileModel = runtime.Types.Result.DefaultSelection<Prisma.$SiteProfilePayload>;
export type AggregateSiteProfile = {
    _count: SiteProfileCountAggregateOutputType | null;
    _avg: SiteProfileAvgAggregateOutputType | null;
    _sum: SiteProfileSumAggregateOutputType | null;
    _min: SiteProfileMinAggregateOutputType | null;
    _max: SiteProfileMaxAggregateOutputType | null;
};
export type SiteProfileAvgAggregateOutputType = {
    id: number | null;
    avatarMediaId: number | null;
};
export type SiteProfileSumAggregateOutputType = {
    id: number | null;
    avatarMediaId: number | null;
};
export type SiteProfileMinAggregateOutputType = {
    id: number | null;
    displayName: string | null;
    role: string | null;
    heroTitlePrefix: string | null;
    heroDescription: string | null;
    learningNote: string | null;
    footerMessage: string | null;
    avatarMediaId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SiteProfileMaxAggregateOutputType = {
    id: number | null;
    displayName: string | null;
    role: string | null;
    heroTitlePrefix: string | null;
    heroDescription: string | null;
    learningNote: string | null;
    footerMessage: string | null;
    avatarMediaId: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SiteProfileCountAggregateOutputType = {
    id: number;
    displayName: number;
    role: number;
    heroTitlePrefix: number;
    heroDescription: number;
    learningNote: number;
    footerMessage: number;
    avatarMediaId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SiteProfileAvgAggregateInputType = {
    id?: true;
    avatarMediaId?: true;
};
export type SiteProfileSumAggregateInputType = {
    id?: true;
    avatarMediaId?: true;
};
export type SiteProfileMinAggregateInputType = {
    id?: true;
    displayName?: true;
    role?: true;
    heroTitlePrefix?: true;
    heroDescription?: true;
    learningNote?: true;
    footerMessage?: true;
    avatarMediaId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SiteProfileMaxAggregateInputType = {
    id?: true;
    displayName?: true;
    role?: true;
    heroTitlePrefix?: true;
    heroDescription?: true;
    learningNote?: true;
    footerMessage?: true;
    avatarMediaId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SiteProfileCountAggregateInputType = {
    id?: true;
    displayName?: true;
    role?: true;
    heroTitlePrefix?: true;
    heroDescription?: true;
    learningNote?: true;
    footerMessage?: true;
    avatarMediaId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SiteProfileAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SiteProfile to aggregate.
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SiteProfiles to fetch.
     */
    orderBy?: Prisma.SiteProfileOrderByWithRelationInput | Prisma.SiteProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SiteProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SiteProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SiteProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SiteProfiles
    **/
    _count?: true | SiteProfileCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: SiteProfileAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: SiteProfileSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SiteProfileMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SiteProfileMaxAggregateInputType;
};
export type GetSiteProfileAggregateType<T extends SiteProfileAggregateArgs> = {
    [P in keyof T & keyof AggregateSiteProfile]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSiteProfile[P]> : Prisma.GetScalarType<T[P], AggregateSiteProfile[P]>;
};
export type SiteProfileGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SiteProfileWhereInput;
    orderBy?: Prisma.SiteProfileOrderByWithAggregationInput | Prisma.SiteProfileOrderByWithAggregationInput[];
    by: Prisma.SiteProfileScalarFieldEnum[] | Prisma.SiteProfileScalarFieldEnum;
    having?: Prisma.SiteProfileScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SiteProfileCountAggregateInputType | true;
    _avg?: SiteProfileAvgAggregateInputType;
    _sum?: SiteProfileSumAggregateInputType;
    _min?: SiteProfileMinAggregateInputType;
    _max?: SiteProfileMaxAggregateInputType;
};
export type SiteProfileGroupByOutputType = {
    id: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    avatarMediaId: number | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SiteProfileCountAggregateOutputType | null;
    _avg: SiteProfileAvgAggregateOutputType | null;
    _sum: SiteProfileSumAggregateOutputType | null;
    _min: SiteProfileMinAggregateOutputType | null;
    _max: SiteProfileMaxAggregateOutputType | null;
};
export type GetSiteProfileGroupByPayload<T extends SiteProfileGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SiteProfileGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SiteProfileGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SiteProfileGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SiteProfileGroupByOutputType[P]>;
}>>;
export type SiteProfileWhereInput = {
    AND?: Prisma.SiteProfileWhereInput | Prisma.SiteProfileWhereInput[];
    OR?: Prisma.SiteProfileWhereInput[];
    NOT?: Prisma.SiteProfileWhereInput | Prisma.SiteProfileWhereInput[];
    id?: Prisma.IntFilter<"SiteProfile"> | number;
    displayName?: Prisma.StringFilter<"SiteProfile"> | string;
    role?: Prisma.StringFilter<"SiteProfile"> | string;
    heroTitlePrefix?: Prisma.StringFilter<"SiteProfile"> | string;
    heroDescription?: Prisma.StringFilter<"SiteProfile"> | string;
    learningNote?: Prisma.StringFilter<"SiteProfile"> | string;
    footerMessage?: Prisma.StringFilter<"SiteProfile"> | string;
    avatarMediaId?: Prisma.IntNullableFilter<"SiteProfile"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
    avatarMedia?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
};
export type SiteProfileOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    heroTitlePrefix?: Prisma.SortOrder;
    heroDescription?: Prisma.SortOrder;
    learningNote?: Prisma.SortOrder;
    footerMessage?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    avatarMedia?: Prisma.MediaAssetOrderByWithRelationInput;
};
export type SiteProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SiteProfileWhereInput | Prisma.SiteProfileWhereInput[];
    OR?: Prisma.SiteProfileWhereInput[];
    NOT?: Prisma.SiteProfileWhereInput | Prisma.SiteProfileWhereInput[];
    displayName?: Prisma.StringFilter<"SiteProfile"> | string;
    role?: Prisma.StringFilter<"SiteProfile"> | string;
    heroTitlePrefix?: Prisma.StringFilter<"SiteProfile"> | string;
    heroDescription?: Prisma.StringFilter<"SiteProfile"> | string;
    learningNote?: Prisma.StringFilter<"SiteProfile"> | string;
    footerMessage?: Prisma.StringFilter<"SiteProfile"> | string;
    avatarMediaId?: Prisma.IntNullableFilter<"SiteProfile"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
    avatarMedia?: Prisma.XOR<Prisma.MediaAssetNullableScalarRelationFilter, Prisma.MediaAssetWhereInput> | null;
}, "id">;
export type SiteProfileOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    heroTitlePrefix?: Prisma.SortOrder;
    heroDescription?: Prisma.SortOrder;
    learningNote?: Prisma.SortOrder;
    footerMessage?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SiteProfileCountOrderByAggregateInput;
    _avg?: Prisma.SiteProfileAvgOrderByAggregateInput;
    _max?: Prisma.SiteProfileMaxOrderByAggregateInput;
    _min?: Prisma.SiteProfileMinOrderByAggregateInput;
    _sum?: Prisma.SiteProfileSumOrderByAggregateInput;
};
export type SiteProfileScalarWhereWithAggregatesInput = {
    AND?: Prisma.SiteProfileScalarWhereWithAggregatesInput | Prisma.SiteProfileScalarWhereWithAggregatesInput[];
    OR?: Prisma.SiteProfileScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SiteProfileScalarWhereWithAggregatesInput | Prisma.SiteProfileScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SiteProfile"> | number;
    displayName?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    role?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    heroTitlePrefix?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    heroDescription?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    learningNote?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    footerMessage?: Prisma.StringWithAggregatesFilter<"SiteProfile"> | string;
    avatarMediaId?: Prisma.IntNullableWithAggregatesFilter<"SiteProfile"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SiteProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SiteProfile"> | Date | string;
};
export type SiteProfileCreateInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    avatarMedia?: Prisma.MediaAssetCreateNestedOneWithoutSiteProfileAvatarInput;
};
export type SiteProfileUncheckedCreateInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    avatarMediaId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SiteProfileUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    avatarMedia?: Prisma.MediaAssetUpdateOneWithoutSiteProfileAvatarNestedInput;
};
export type SiteProfileUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    avatarMediaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileCreateManyInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    avatarMediaId?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SiteProfileUpdateManyMutationInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    avatarMediaId?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    heroTitlePrefix?: Prisma.SortOrder;
    heroDescription?: Prisma.SortOrder;
    learningNote?: Prisma.SortOrder;
    footerMessage?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SiteProfileAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
};
export type SiteProfileMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    heroTitlePrefix?: Prisma.SortOrder;
    heroDescription?: Prisma.SortOrder;
    learningNote?: Prisma.SortOrder;
    footerMessage?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SiteProfileMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    displayName?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    heroTitlePrefix?: Prisma.SortOrder;
    heroDescription?: Prisma.SortOrder;
    learningNote?: Prisma.SortOrder;
    footerMessage?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SiteProfileSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    avatarMediaId?: Prisma.SortOrder;
};
export type SiteProfileListRelationFilter = {
    every?: Prisma.SiteProfileWhereInput;
    some?: Prisma.SiteProfileWhereInput;
    none?: Prisma.SiteProfileWhereInput;
};
export type SiteProfileOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SiteProfileCreateNestedManyWithoutAvatarMediaInput = {
    create?: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput> | Prisma.SiteProfileCreateWithoutAvatarMediaInput[] | Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput[];
    connectOrCreate?: Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput | Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput[];
    createMany?: Prisma.SiteProfileCreateManyAvatarMediaInputEnvelope;
    connect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
};
export type SiteProfileUncheckedCreateNestedManyWithoutAvatarMediaInput = {
    create?: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput> | Prisma.SiteProfileCreateWithoutAvatarMediaInput[] | Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput[];
    connectOrCreate?: Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput | Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput[];
    createMany?: Prisma.SiteProfileCreateManyAvatarMediaInputEnvelope;
    connect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
};
export type SiteProfileUpdateManyWithoutAvatarMediaNestedInput = {
    create?: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput> | Prisma.SiteProfileCreateWithoutAvatarMediaInput[] | Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput[];
    connectOrCreate?: Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput | Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput[];
    upsert?: Prisma.SiteProfileUpsertWithWhereUniqueWithoutAvatarMediaInput | Prisma.SiteProfileUpsertWithWhereUniqueWithoutAvatarMediaInput[];
    createMany?: Prisma.SiteProfileCreateManyAvatarMediaInputEnvelope;
    set?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    disconnect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    delete?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    connect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    update?: Prisma.SiteProfileUpdateWithWhereUniqueWithoutAvatarMediaInput | Prisma.SiteProfileUpdateWithWhereUniqueWithoutAvatarMediaInput[];
    updateMany?: Prisma.SiteProfileUpdateManyWithWhereWithoutAvatarMediaInput | Prisma.SiteProfileUpdateManyWithWhereWithoutAvatarMediaInput[];
    deleteMany?: Prisma.SiteProfileScalarWhereInput | Prisma.SiteProfileScalarWhereInput[];
};
export type SiteProfileUncheckedUpdateManyWithoutAvatarMediaNestedInput = {
    create?: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput> | Prisma.SiteProfileCreateWithoutAvatarMediaInput[] | Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput[];
    connectOrCreate?: Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput | Prisma.SiteProfileCreateOrConnectWithoutAvatarMediaInput[];
    upsert?: Prisma.SiteProfileUpsertWithWhereUniqueWithoutAvatarMediaInput | Prisma.SiteProfileUpsertWithWhereUniqueWithoutAvatarMediaInput[];
    createMany?: Prisma.SiteProfileCreateManyAvatarMediaInputEnvelope;
    set?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    disconnect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    delete?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    connect?: Prisma.SiteProfileWhereUniqueInput | Prisma.SiteProfileWhereUniqueInput[];
    update?: Prisma.SiteProfileUpdateWithWhereUniqueWithoutAvatarMediaInput | Prisma.SiteProfileUpdateWithWhereUniqueWithoutAvatarMediaInput[];
    updateMany?: Prisma.SiteProfileUpdateManyWithWhereWithoutAvatarMediaInput | Prisma.SiteProfileUpdateManyWithWhereWithoutAvatarMediaInput[];
    deleteMany?: Prisma.SiteProfileScalarWhereInput | Prisma.SiteProfileScalarWhereInput[];
};
export type SiteProfileCreateWithoutAvatarMediaInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SiteProfileUncheckedCreateWithoutAvatarMediaInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SiteProfileCreateOrConnectWithoutAvatarMediaInput = {
    where: Prisma.SiteProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput>;
};
export type SiteProfileCreateManyAvatarMediaInputEnvelope = {
    data: Prisma.SiteProfileCreateManyAvatarMediaInput | Prisma.SiteProfileCreateManyAvatarMediaInput[];
    skipDuplicates?: boolean;
};
export type SiteProfileUpsertWithWhereUniqueWithoutAvatarMediaInput = {
    where: Prisma.SiteProfileWhereUniqueInput;
    update: Prisma.XOR<Prisma.SiteProfileUpdateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedUpdateWithoutAvatarMediaInput>;
    create: Prisma.XOR<Prisma.SiteProfileCreateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedCreateWithoutAvatarMediaInput>;
};
export type SiteProfileUpdateWithWhereUniqueWithoutAvatarMediaInput = {
    where: Prisma.SiteProfileWhereUniqueInput;
    data: Prisma.XOR<Prisma.SiteProfileUpdateWithoutAvatarMediaInput, Prisma.SiteProfileUncheckedUpdateWithoutAvatarMediaInput>;
};
export type SiteProfileUpdateManyWithWhereWithoutAvatarMediaInput = {
    where: Prisma.SiteProfileScalarWhereInput;
    data: Prisma.XOR<Prisma.SiteProfileUpdateManyMutationInput, Prisma.SiteProfileUncheckedUpdateManyWithoutAvatarMediaInput>;
};
export type SiteProfileScalarWhereInput = {
    AND?: Prisma.SiteProfileScalarWhereInput | Prisma.SiteProfileScalarWhereInput[];
    OR?: Prisma.SiteProfileScalarWhereInput[];
    NOT?: Prisma.SiteProfileScalarWhereInput | Prisma.SiteProfileScalarWhereInput[];
    id?: Prisma.IntFilter<"SiteProfile"> | number;
    displayName?: Prisma.StringFilter<"SiteProfile"> | string;
    role?: Prisma.StringFilter<"SiteProfile"> | string;
    heroTitlePrefix?: Prisma.StringFilter<"SiteProfile"> | string;
    heroDescription?: Prisma.StringFilter<"SiteProfile"> | string;
    learningNote?: Prisma.StringFilter<"SiteProfile"> | string;
    footerMessage?: Prisma.StringFilter<"SiteProfile"> | string;
    avatarMediaId?: Prisma.IntNullableFilter<"SiteProfile"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SiteProfile"> | Date | string;
};
export type SiteProfileCreateManyAvatarMediaInput = {
    id?: number;
    displayName: string;
    role: string;
    heroTitlePrefix: string;
    heroDescription: string;
    learningNote: string;
    footerMessage: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SiteProfileUpdateWithoutAvatarMediaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileUncheckedUpdateWithoutAvatarMediaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileUncheckedUpdateManyWithoutAvatarMediaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    displayName?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitlePrefix?: Prisma.StringFieldUpdateOperationsInput | string;
    heroDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    learningNote?: Prisma.StringFieldUpdateOperationsInput | string;
    footerMessage?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SiteProfileSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    displayName?: boolean;
    role?: boolean;
    heroTitlePrefix?: boolean;
    heroDescription?: boolean;
    learningNote?: boolean;
    footerMessage?: boolean;
    avatarMediaId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
}, ExtArgs["result"]["siteProfile"]>;
export type SiteProfileSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    displayName?: boolean;
    role?: boolean;
    heroTitlePrefix?: boolean;
    heroDescription?: boolean;
    learningNote?: boolean;
    footerMessage?: boolean;
    avatarMediaId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
}, ExtArgs["result"]["siteProfile"]>;
export type SiteProfileSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    displayName?: boolean;
    role?: boolean;
    heroTitlePrefix?: boolean;
    heroDescription?: boolean;
    learningNote?: boolean;
    footerMessage?: boolean;
    avatarMediaId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
}, ExtArgs["result"]["siteProfile"]>;
export type SiteProfileSelectScalar = {
    id?: boolean;
    displayName?: boolean;
    role?: boolean;
    heroTitlePrefix?: boolean;
    heroDescription?: boolean;
    learningNote?: boolean;
    footerMessage?: boolean;
    avatarMediaId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SiteProfileOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "displayName" | "role" | "heroTitlePrefix" | "heroDescription" | "learningNote" | "footerMessage" | "avatarMediaId" | "createdAt" | "updatedAt", ExtArgs["result"]["siteProfile"]>;
export type SiteProfileInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
};
export type SiteProfileIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
};
export type SiteProfileIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    avatarMedia?: boolean | Prisma.SiteProfile$avatarMediaArgs<ExtArgs>;
};
export type $SiteProfilePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SiteProfile";
    objects: {
        avatarMedia: Prisma.$MediaAssetPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        displayName: string;
        role: string;
        heroTitlePrefix: string;
        heroDescription: string;
        learningNote: string;
        footerMessage: string;
        avatarMediaId: number | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["siteProfile"]>;
    composites: {};
};
export type SiteProfileGetPayload<S extends boolean | null | undefined | SiteProfileDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload, S>;
export type SiteProfileCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SiteProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SiteProfileCountAggregateInputType | true;
};
export interface SiteProfileDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SiteProfile'];
        meta: {
            name: 'SiteProfile';
        };
    };
    /**
     * Find zero or one SiteProfile that matches the filter.
     * @param {SiteProfileFindUniqueArgs} args - Arguments to find a SiteProfile
     * @example
     * // Get one SiteProfile
     * const siteProfile = await prisma.siteProfile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SiteProfileFindUniqueArgs>(args: Prisma.SelectSubset<T, SiteProfileFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SiteProfile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SiteProfileFindUniqueOrThrowArgs} args - Arguments to find a SiteProfile
     * @example
     * // Get one SiteProfile
     * const siteProfile = await prisma.siteProfile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SiteProfileFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SiteProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SiteProfile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileFindFirstArgs} args - Arguments to find a SiteProfile
     * @example
     * // Get one SiteProfile
     * const siteProfile = await prisma.siteProfile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SiteProfileFindFirstArgs>(args?: Prisma.SelectSubset<T, SiteProfileFindFirstArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SiteProfile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileFindFirstOrThrowArgs} args - Arguments to find a SiteProfile
     * @example
     * // Get one SiteProfile
     * const siteProfile = await prisma.siteProfile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SiteProfileFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SiteProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SiteProfiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SiteProfiles
     * const siteProfiles = await prisma.siteProfile.findMany()
     *
     * // Get first 10 SiteProfiles
     * const siteProfiles = await prisma.siteProfile.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const siteProfileWithIdOnly = await prisma.siteProfile.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SiteProfileFindManyArgs>(args?: Prisma.SelectSubset<T, SiteProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SiteProfile.
     * @param {SiteProfileCreateArgs} args - Arguments to create a SiteProfile.
     * @example
     * // Create one SiteProfile
     * const SiteProfile = await prisma.siteProfile.create({
     *   data: {
     *     // ... data to create a SiteProfile
     *   }
     * })
     *
     */
    create<T extends SiteProfileCreateArgs>(args: Prisma.SelectSubset<T, SiteProfileCreateArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SiteProfiles.
     * @param {SiteProfileCreateManyArgs} args - Arguments to create many SiteProfiles.
     * @example
     * // Create many SiteProfiles
     * const siteProfile = await prisma.siteProfile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SiteProfileCreateManyArgs>(args?: Prisma.SelectSubset<T, SiteProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many SiteProfiles and returns the data saved in the database.
     * @param {SiteProfileCreateManyAndReturnArgs} args - Arguments to create many SiteProfiles.
     * @example
     * // Create many SiteProfiles
     * const siteProfile = await prisma.siteProfile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many SiteProfiles and only return the `id`
     * const siteProfileWithIdOnly = await prisma.siteProfile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SiteProfileCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SiteProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a SiteProfile.
     * @param {SiteProfileDeleteArgs} args - Arguments to delete one SiteProfile.
     * @example
     * // Delete one SiteProfile
     * const SiteProfile = await prisma.siteProfile.delete({
     *   where: {
     *     // ... filter to delete one SiteProfile
     *   }
     * })
     *
     */
    delete<T extends SiteProfileDeleteArgs>(args: Prisma.SelectSubset<T, SiteProfileDeleteArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SiteProfile.
     * @param {SiteProfileUpdateArgs} args - Arguments to update one SiteProfile.
     * @example
     * // Update one SiteProfile
     * const siteProfile = await prisma.siteProfile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SiteProfileUpdateArgs>(args: Prisma.SelectSubset<T, SiteProfileUpdateArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SiteProfiles.
     * @param {SiteProfileDeleteManyArgs} args - Arguments to filter SiteProfiles to delete.
     * @example
     * // Delete a few SiteProfiles
     * const { count } = await prisma.siteProfile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SiteProfileDeleteManyArgs>(args?: Prisma.SelectSubset<T, SiteProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SiteProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SiteProfiles
     * const siteProfile = await prisma.siteProfile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SiteProfileUpdateManyArgs>(args: Prisma.SelectSubset<T, SiteProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SiteProfiles and returns the data updated in the database.
     * @param {SiteProfileUpdateManyAndReturnArgs} args - Arguments to update many SiteProfiles.
     * @example
     * // Update many SiteProfiles
     * const siteProfile = await prisma.siteProfile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more SiteProfiles and only return the `id`
     * const siteProfileWithIdOnly = await prisma.siteProfile.updateManyAndReturn({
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
    updateManyAndReturn<T extends SiteProfileUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SiteProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one SiteProfile.
     * @param {SiteProfileUpsertArgs} args - Arguments to update or create a SiteProfile.
     * @example
     * // Update or create a SiteProfile
     * const siteProfile = await prisma.siteProfile.upsert({
     *   create: {
     *     // ... data to create a SiteProfile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SiteProfile we want to update
     *   }
     * })
     */
    upsert<T extends SiteProfileUpsertArgs>(args: Prisma.SelectSubset<T, SiteProfileUpsertArgs<ExtArgs>>): Prisma.Prisma__SiteProfileClient<runtime.Types.Result.GetResult<Prisma.$SiteProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SiteProfiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileCountArgs} args - Arguments to filter SiteProfiles to count.
     * @example
     * // Count the number of SiteProfiles
     * const count = await prisma.siteProfile.count({
     *   where: {
     *     // ... the filter for the SiteProfiles we want to count
     *   }
     * })
    **/
    count<T extends SiteProfileCountArgs>(args?: Prisma.Subset<T, SiteProfileCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SiteProfileCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SiteProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SiteProfileAggregateArgs>(args: Prisma.Subset<T, SiteProfileAggregateArgs>): Prisma.PrismaPromise<GetSiteProfileAggregateType<T>>;
    /**
     * Group by SiteProfile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SiteProfileGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SiteProfileGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SiteProfileGroupByArgs['orderBy'];
    } : {
        orderBy?: SiteProfileGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SiteProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSiteProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SiteProfile model
     */
    readonly fields: SiteProfileFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SiteProfile.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SiteProfileClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    avatarMedia<T extends Prisma.SiteProfile$avatarMediaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SiteProfile$avatarMediaArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the SiteProfile model
 */
export interface SiteProfileFieldRefs {
    readonly id: Prisma.FieldRef<"SiteProfile", 'Int'>;
    readonly displayName: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly role: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly heroTitlePrefix: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly heroDescription: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly learningNote: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly footerMessage: Prisma.FieldRef<"SiteProfile", 'String'>;
    readonly avatarMediaId: Prisma.FieldRef<"SiteProfile", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"SiteProfile", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SiteProfile", 'DateTime'>;
}
/**
 * SiteProfile findUnique
 */
export type SiteProfileFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which SiteProfile to fetch.
     */
    where: Prisma.SiteProfileWhereUniqueInput;
};
/**
 * SiteProfile findUniqueOrThrow
 */
export type SiteProfileFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which SiteProfile to fetch.
     */
    where: Prisma.SiteProfileWhereUniqueInput;
};
/**
 * SiteProfile findFirst
 */
export type SiteProfileFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which SiteProfile to fetch.
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SiteProfiles to fetch.
     */
    orderBy?: Prisma.SiteProfileOrderByWithRelationInput | Prisma.SiteProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SiteProfiles.
     */
    cursor?: Prisma.SiteProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SiteProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SiteProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SiteProfiles.
     */
    distinct?: Prisma.SiteProfileScalarFieldEnum | Prisma.SiteProfileScalarFieldEnum[];
};
/**
 * SiteProfile findFirstOrThrow
 */
export type SiteProfileFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which SiteProfile to fetch.
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SiteProfiles to fetch.
     */
    orderBy?: Prisma.SiteProfileOrderByWithRelationInput | Prisma.SiteProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SiteProfiles.
     */
    cursor?: Prisma.SiteProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SiteProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SiteProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SiteProfiles.
     */
    distinct?: Prisma.SiteProfileScalarFieldEnum | Prisma.SiteProfileScalarFieldEnum[];
};
/**
 * SiteProfile findMany
 */
export type SiteProfileFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which SiteProfiles to fetch.
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SiteProfiles to fetch.
     */
    orderBy?: Prisma.SiteProfileOrderByWithRelationInput | Prisma.SiteProfileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SiteProfiles.
     */
    cursor?: Prisma.SiteProfileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SiteProfiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SiteProfiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SiteProfiles.
     */
    distinct?: Prisma.SiteProfileScalarFieldEnum | Prisma.SiteProfileScalarFieldEnum[];
};
/**
 * SiteProfile create
 */
export type SiteProfileCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a SiteProfile.
     */
    data: Prisma.XOR<Prisma.SiteProfileCreateInput, Prisma.SiteProfileUncheckedCreateInput>;
};
/**
 * SiteProfile createMany
 */
export type SiteProfileCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SiteProfiles.
     */
    data: Prisma.SiteProfileCreateManyInput | Prisma.SiteProfileCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SiteProfile createManyAndReturn
 */
export type SiteProfileCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SiteProfile
     */
    select?: Prisma.SiteProfileSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SiteProfile
     */
    omit?: Prisma.SiteProfileOmit<ExtArgs> | null;
    /**
     * The data used to create many SiteProfiles.
     */
    data: Prisma.SiteProfileCreateManyInput | Prisma.SiteProfileCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SiteProfileIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * SiteProfile update
 */
export type SiteProfileUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a SiteProfile.
     */
    data: Prisma.XOR<Prisma.SiteProfileUpdateInput, Prisma.SiteProfileUncheckedUpdateInput>;
    /**
     * Choose, which SiteProfile to update.
     */
    where: Prisma.SiteProfileWhereUniqueInput;
};
/**
 * SiteProfile updateMany
 */
export type SiteProfileUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SiteProfiles.
     */
    data: Prisma.XOR<Prisma.SiteProfileUpdateManyMutationInput, Prisma.SiteProfileUncheckedUpdateManyInput>;
    /**
     * Filter which SiteProfiles to update
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * Limit how many SiteProfiles to update.
     */
    limit?: number;
};
/**
 * SiteProfile updateManyAndReturn
 */
export type SiteProfileUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SiteProfile
     */
    select?: Prisma.SiteProfileSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SiteProfile
     */
    omit?: Prisma.SiteProfileOmit<ExtArgs> | null;
    /**
     * The data used to update SiteProfiles.
     */
    data: Prisma.XOR<Prisma.SiteProfileUpdateManyMutationInput, Prisma.SiteProfileUncheckedUpdateManyInput>;
    /**
     * Filter which SiteProfiles to update
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * Limit how many SiteProfiles to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SiteProfileIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * SiteProfile upsert
 */
export type SiteProfileUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the SiteProfile to update in case it exists.
     */
    where: Prisma.SiteProfileWhereUniqueInput;
    /**
     * In case the SiteProfile found by the `where` argument doesn't exist, create a new SiteProfile with this data.
     */
    create: Prisma.XOR<Prisma.SiteProfileCreateInput, Prisma.SiteProfileUncheckedCreateInput>;
    /**
     * In case the SiteProfile was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SiteProfileUpdateInput, Prisma.SiteProfileUncheckedUpdateInput>;
};
/**
 * SiteProfile delete
 */
export type SiteProfileDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which SiteProfile to delete.
     */
    where: Prisma.SiteProfileWhereUniqueInput;
};
/**
 * SiteProfile deleteMany
 */
export type SiteProfileDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SiteProfiles to delete
     */
    where?: Prisma.SiteProfileWhereInput;
    /**
     * Limit how many SiteProfiles to delete.
     */
    limit?: number;
};
/**
 * SiteProfile.avatarMedia
 */
export type SiteProfile$avatarMediaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.MediaAssetWhereInput;
};
/**
 * SiteProfile without action
 */
export type SiteProfileDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=SiteProfile.d.ts.map