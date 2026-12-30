import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model MediaContent
 *
 */
export type MediaContentModel = runtime.Types.Result.DefaultSelection<Prisma.$MediaContentPayload>;
export type AggregateMediaContent = {
    _count: MediaContentCountAggregateOutputType | null;
    _avg: MediaContentAvgAggregateOutputType | null;
    _sum: MediaContentSumAggregateOutputType | null;
    _min: MediaContentMinAggregateOutputType | null;
    _max: MediaContentMaxAggregateOutputType | null;
};
export type MediaContentAvgAggregateOutputType = {
    mediaId: number | null;
};
export type MediaContentSumAggregateOutputType = {
    mediaId: number | null;
};
export type MediaContentMinAggregateOutputType = {
    mediaId: number | null;
    bytes: runtime.Bytes | null;
    sha256: string | null;
};
export type MediaContentMaxAggregateOutputType = {
    mediaId: number | null;
    bytes: runtime.Bytes | null;
    sha256: string | null;
};
export type MediaContentCountAggregateOutputType = {
    mediaId: number;
    bytes: number;
    sha256: number;
    _all: number;
};
export type MediaContentAvgAggregateInputType = {
    mediaId?: true;
};
export type MediaContentSumAggregateInputType = {
    mediaId?: true;
};
export type MediaContentMinAggregateInputType = {
    mediaId?: true;
    bytes?: true;
    sha256?: true;
};
export type MediaContentMaxAggregateInputType = {
    mediaId?: true;
    bytes?: true;
    sha256?: true;
};
export type MediaContentCountAggregateInputType = {
    mediaId?: true;
    bytes?: true;
    sha256?: true;
    _all?: true;
};
export type MediaContentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaContent to aggregate.
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaContents to fetch.
     */
    orderBy?: Prisma.MediaContentOrderByWithRelationInput | Prisma.MediaContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.MediaContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaContents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaContents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned MediaContents
    **/
    _count?: true | MediaContentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MediaContentAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MediaContentSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MediaContentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MediaContentMaxAggregateInputType;
};
export type GetMediaContentAggregateType<T extends MediaContentAggregateArgs> = {
    [P in keyof T & keyof AggregateMediaContent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMediaContent[P]> : Prisma.GetScalarType<T[P], AggregateMediaContent[P]>;
};
export type MediaContentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MediaContentWhereInput;
    orderBy?: Prisma.MediaContentOrderByWithAggregationInput | Prisma.MediaContentOrderByWithAggregationInput[];
    by: Prisma.MediaContentScalarFieldEnum[] | Prisma.MediaContentScalarFieldEnum;
    having?: Prisma.MediaContentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MediaContentCountAggregateInputType | true;
    _avg?: MediaContentAvgAggregateInputType;
    _sum?: MediaContentSumAggregateInputType;
    _min?: MediaContentMinAggregateInputType;
    _max?: MediaContentMaxAggregateInputType;
};
export type MediaContentGroupByOutputType = {
    mediaId: number;
    bytes: runtime.Bytes;
    sha256: string;
    _count: MediaContentCountAggregateOutputType | null;
    _avg: MediaContentAvgAggregateOutputType | null;
    _sum: MediaContentSumAggregateOutputType | null;
    _min: MediaContentMinAggregateOutputType | null;
    _max: MediaContentMaxAggregateOutputType | null;
};
export type GetMediaContentGroupByPayload<T extends MediaContentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MediaContentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MediaContentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MediaContentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MediaContentGroupByOutputType[P]>;
}>>;
export type MediaContentWhereInput = {
    AND?: Prisma.MediaContentWhereInput | Prisma.MediaContentWhereInput[];
    OR?: Prisma.MediaContentWhereInput[];
    NOT?: Prisma.MediaContentWhereInput | Prisma.MediaContentWhereInput[];
    mediaId?: Prisma.IntFilter<"MediaContent"> | number;
    bytes?: Prisma.BytesFilter<"MediaContent"> | runtime.Bytes;
    sha256?: Prisma.StringFilter<"MediaContent"> | string;
    media?: Prisma.XOR<Prisma.MediaAssetScalarRelationFilter, Prisma.MediaAssetWhereInput>;
};
export type MediaContentOrderByWithRelationInput = {
    mediaId?: Prisma.SortOrder;
    bytes?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    media?: Prisma.MediaAssetOrderByWithRelationInput;
};
export type MediaContentWhereUniqueInput = Prisma.AtLeast<{
    mediaId?: number;
    AND?: Prisma.MediaContentWhereInput | Prisma.MediaContentWhereInput[];
    OR?: Prisma.MediaContentWhereInput[];
    NOT?: Prisma.MediaContentWhereInput | Prisma.MediaContentWhereInput[];
    bytes?: Prisma.BytesFilter<"MediaContent"> | runtime.Bytes;
    sha256?: Prisma.StringFilter<"MediaContent"> | string;
    media?: Prisma.XOR<Prisma.MediaAssetScalarRelationFilter, Prisma.MediaAssetWhereInput>;
}, "mediaId">;
export type MediaContentOrderByWithAggregationInput = {
    mediaId?: Prisma.SortOrder;
    bytes?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
    _count?: Prisma.MediaContentCountOrderByAggregateInput;
    _avg?: Prisma.MediaContentAvgOrderByAggregateInput;
    _max?: Prisma.MediaContentMaxOrderByAggregateInput;
    _min?: Prisma.MediaContentMinOrderByAggregateInput;
    _sum?: Prisma.MediaContentSumOrderByAggregateInput;
};
export type MediaContentScalarWhereWithAggregatesInput = {
    AND?: Prisma.MediaContentScalarWhereWithAggregatesInput | Prisma.MediaContentScalarWhereWithAggregatesInput[];
    OR?: Prisma.MediaContentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MediaContentScalarWhereWithAggregatesInput | Prisma.MediaContentScalarWhereWithAggregatesInput[];
    mediaId?: Prisma.IntWithAggregatesFilter<"MediaContent"> | number;
    bytes?: Prisma.BytesWithAggregatesFilter<"MediaContent"> | runtime.Bytes;
    sha256?: Prisma.StringWithAggregatesFilter<"MediaContent"> | string;
};
export type MediaContentCreateInput = {
    bytes: runtime.Bytes;
    sha256: string;
    media: Prisma.MediaAssetCreateNestedOneWithoutContentInput;
};
export type MediaContentUncheckedCreateInput = {
    mediaId: number;
    bytes: runtime.Bytes;
    sha256: string;
};
export type MediaContentUpdateInput = {
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
    media?: Prisma.MediaAssetUpdateOneRequiredWithoutContentNestedInput;
};
export type MediaContentUncheckedUpdateInput = {
    mediaId?: Prisma.IntFieldUpdateOperationsInput | number;
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MediaContentCreateManyInput = {
    mediaId: number;
    bytes: runtime.Bytes;
    sha256: string;
};
export type MediaContentUpdateManyMutationInput = {
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MediaContentUncheckedUpdateManyInput = {
    mediaId?: Prisma.IntFieldUpdateOperationsInput | number;
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MediaContentCountOrderByAggregateInput = {
    mediaId?: Prisma.SortOrder;
    bytes?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
};
export type MediaContentAvgOrderByAggregateInput = {
    mediaId?: Prisma.SortOrder;
};
export type MediaContentMaxOrderByAggregateInput = {
    mediaId?: Prisma.SortOrder;
    bytes?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
};
export type MediaContentMinOrderByAggregateInput = {
    mediaId?: Prisma.SortOrder;
    bytes?: Prisma.SortOrder;
    sha256?: Prisma.SortOrder;
};
export type MediaContentSumOrderByAggregateInput = {
    mediaId?: Prisma.SortOrder;
};
export type MediaContentNullableScalarRelationFilter = {
    is?: Prisma.MediaContentWhereInput | null;
    isNot?: Prisma.MediaContentWhereInput | null;
};
export type BytesFieldUpdateOperationsInput = {
    set?: runtime.Bytes;
};
export type MediaContentCreateNestedOneWithoutMediaInput = {
    create?: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
    connectOrCreate?: Prisma.MediaContentCreateOrConnectWithoutMediaInput;
    connect?: Prisma.MediaContentWhereUniqueInput;
};
export type MediaContentUncheckedCreateNestedOneWithoutMediaInput = {
    create?: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
    connectOrCreate?: Prisma.MediaContentCreateOrConnectWithoutMediaInput;
    connect?: Prisma.MediaContentWhereUniqueInput;
};
export type MediaContentUpdateOneWithoutMediaNestedInput = {
    create?: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
    connectOrCreate?: Prisma.MediaContentCreateOrConnectWithoutMediaInput;
    upsert?: Prisma.MediaContentUpsertWithoutMediaInput;
    disconnect?: Prisma.MediaContentWhereInput | boolean;
    delete?: Prisma.MediaContentWhereInput | boolean;
    connect?: Prisma.MediaContentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaContentUpdateToOneWithWhereWithoutMediaInput, Prisma.MediaContentUpdateWithoutMediaInput>, Prisma.MediaContentUncheckedUpdateWithoutMediaInput>;
};
export type MediaContentUncheckedUpdateOneWithoutMediaNestedInput = {
    create?: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
    connectOrCreate?: Prisma.MediaContentCreateOrConnectWithoutMediaInput;
    upsert?: Prisma.MediaContentUpsertWithoutMediaInput;
    disconnect?: Prisma.MediaContentWhereInput | boolean;
    delete?: Prisma.MediaContentWhereInput | boolean;
    connect?: Prisma.MediaContentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MediaContentUpdateToOneWithWhereWithoutMediaInput, Prisma.MediaContentUpdateWithoutMediaInput>, Prisma.MediaContentUncheckedUpdateWithoutMediaInput>;
};
export type MediaContentCreateWithoutMediaInput = {
    bytes: runtime.Bytes;
    sha256: string;
};
export type MediaContentUncheckedCreateWithoutMediaInput = {
    bytes: runtime.Bytes;
    sha256: string;
};
export type MediaContentCreateOrConnectWithoutMediaInput = {
    where: Prisma.MediaContentWhereUniqueInput;
    create: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
};
export type MediaContentUpsertWithoutMediaInput = {
    update: Prisma.XOR<Prisma.MediaContentUpdateWithoutMediaInput, Prisma.MediaContentUncheckedUpdateWithoutMediaInput>;
    create: Prisma.XOR<Prisma.MediaContentCreateWithoutMediaInput, Prisma.MediaContentUncheckedCreateWithoutMediaInput>;
    where?: Prisma.MediaContentWhereInput;
};
export type MediaContentUpdateToOneWithWhereWithoutMediaInput = {
    where?: Prisma.MediaContentWhereInput;
    data: Prisma.XOR<Prisma.MediaContentUpdateWithoutMediaInput, Prisma.MediaContentUncheckedUpdateWithoutMediaInput>;
};
export type MediaContentUpdateWithoutMediaInput = {
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MediaContentUncheckedUpdateWithoutMediaInput = {
    bytes?: Prisma.BytesFieldUpdateOperationsInput | runtime.Bytes;
    sha256?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MediaContentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mediaId?: boolean;
    bytes?: boolean;
    sha256?: boolean;
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mediaContent"]>;
export type MediaContentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mediaId?: boolean;
    bytes?: boolean;
    sha256?: boolean;
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mediaContent"]>;
export type MediaContentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    mediaId?: boolean;
    bytes?: boolean;
    sha256?: boolean;
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["mediaContent"]>;
export type MediaContentSelectScalar = {
    mediaId?: boolean;
    bytes?: boolean;
    sha256?: boolean;
};
export type MediaContentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"mediaId" | "bytes" | "sha256", ExtArgs["result"]["mediaContent"]>;
export type MediaContentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
};
export type MediaContentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
};
export type MediaContentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    media?: boolean | Prisma.MediaAssetDefaultArgs<ExtArgs>;
};
export type $MediaContentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MediaContent";
    objects: {
        media: Prisma.$MediaAssetPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        mediaId: number;
        bytes: runtime.Bytes;
        sha256: string;
    }, ExtArgs["result"]["mediaContent"]>;
    composites: {};
};
export type MediaContentGetPayload<S extends boolean | null | undefined | MediaContentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MediaContentPayload, S>;
export type MediaContentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MediaContentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MediaContentCountAggregateInputType | true;
};
export interface MediaContentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MediaContent'];
        meta: {
            name: 'MediaContent';
        };
    };
    /**
     * Find zero or one MediaContent that matches the filter.
     * @param {MediaContentFindUniqueArgs} args - Arguments to find a MediaContent
     * @example
     * // Get one MediaContent
     * const mediaContent = await prisma.mediaContent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MediaContentFindUniqueArgs>(args: Prisma.SelectSubset<T, MediaContentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one MediaContent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MediaContentFindUniqueOrThrowArgs} args - Arguments to find a MediaContent
     * @example
     * // Get one MediaContent
     * const mediaContent = await prisma.mediaContent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MediaContentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MediaContentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaContent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentFindFirstArgs} args - Arguments to find a MediaContent
     * @example
     * // Get one MediaContent
     * const mediaContent = await prisma.mediaContent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MediaContentFindFirstArgs>(args?: Prisma.SelectSubset<T, MediaContentFindFirstArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first MediaContent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentFindFirstOrThrowArgs} args - Arguments to find a MediaContent
     * @example
     * // Get one MediaContent
     * const mediaContent = await prisma.mediaContent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MediaContentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MediaContentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more MediaContents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MediaContents
     * const mediaContents = await prisma.mediaContent.findMany()
     *
     * // Get first 10 MediaContents
     * const mediaContents = await prisma.mediaContent.findMany({ take: 10 })
     *
     * // Only select the `mediaId`
     * const mediaContentWithMediaIdOnly = await prisma.mediaContent.findMany({ select: { mediaId: true } })
     *
     */
    findMany<T extends MediaContentFindManyArgs>(args?: Prisma.SelectSubset<T, MediaContentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a MediaContent.
     * @param {MediaContentCreateArgs} args - Arguments to create a MediaContent.
     * @example
     * // Create one MediaContent
     * const MediaContent = await prisma.mediaContent.create({
     *   data: {
     *     // ... data to create a MediaContent
     *   }
     * })
     *
     */
    create<T extends MediaContentCreateArgs>(args: Prisma.SelectSubset<T, MediaContentCreateArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many MediaContents.
     * @param {MediaContentCreateManyArgs} args - Arguments to create many MediaContents.
     * @example
     * // Create many MediaContents
     * const mediaContent = await prisma.mediaContent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends MediaContentCreateManyArgs>(args?: Prisma.SelectSubset<T, MediaContentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many MediaContents and returns the data saved in the database.
     * @param {MediaContentCreateManyAndReturnArgs} args - Arguments to create many MediaContents.
     * @example
     * // Create many MediaContents
     * const mediaContent = await prisma.mediaContent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many MediaContents and only return the `mediaId`
     * const mediaContentWithMediaIdOnly = await prisma.mediaContent.createManyAndReturn({
     *   select: { mediaId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends MediaContentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MediaContentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a MediaContent.
     * @param {MediaContentDeleteArgs} args - Arguments to delete one MediaContent.
     * @example
     * // Delete one MediaContent
     * const MediaContent = await prisma.mediaContent.delete({
     *   where: {
     *     // ... filter to delete one MediaContent
     *   }
     * })
     *
     */
    delete<T extends MediaContentDeleteArgs>(args: Prisma.SelectSubset<T, MediaContentDeleteArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one MediaContent.
     * @param {MediaContentUpdateArgs} args - Arguments to update one MediaContent.
     * @example
     * // Update one MediaContent
     * const mediaContent = await prisma.mediaContent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends MediaContentUpdateArgs>(args: Prisma.SelectSubset<T, MediaContentUpdateArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more MediaContents.
     * @param {MediaContentDeleteManyArgs} args - Arguments to filter MediaContents to delete.
     * @example
     * // Delete a few MediaContents
     * const { count } = await prisma.mediaContent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends MediaContentDeleteManyArgs>(args?: Prisma.SelectSubset<T, MediaContentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MediaContents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MediaContents
     * const mediaContent = await prisma.mediaContent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends MediaContentUpdateManyArgs>(args: Prisma.SelectSubset<T, MediaContentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more MediaContents and returns the data updated in the database.
     * @param {MediaContentUpdateManyAndReturnArgs} args - Arguments to update many MediaContents.
     * @example
     * // Update many MediaContents
     * const mediaContent = await prisma.mediaContent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more MediaContents and only return the `mediaId`
     * const mediaContentWithMediaIdOnly = await prisma.mediaContent.updateManyAndReturn({
     *   select: { mediaId: true },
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
    updateManyAndReturn<T extends MediaContentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MediaContentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one MediaContent.
     * @param {MediaContentUpsertArgs} args - Arguments to update or create a MediaContent.
     * @example
     * // Update or create a MediaContent
     * const mediaContent = await prisma.mediaContent.upsert({
     *   create: {
     *     // ... data to create a MediaContent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MediaContent we want to update
     *   }
     * })
     */
    upsert<T extends MediaContentUpsertArgs>(args: Prisma.SelectSubset<T, MediaContentUpsertArgs<ExtArgs>>): Prisma.Prisma__MediaContentClient<runtime.Types.Result.GetResult<Prisma.$MediaContentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of MediaContents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentCountArgs} args - Arguments to filter MediaContents to count.
     * @example
     * // Count the number of MediaContents
     * const count = await prisma.mediaContent.count({
     *   where: {
     *     // ... the filter for the MediaContents we want to count
     *   }
     * })
    **/
    count<T extends MediaContentCountArgs>(args?: Prisma.Subset<T, MediaContentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MediaContentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a MediaContent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MediaContentAggregateArgs>(args: Prisma.Subset<T, MediaContentAggregateArgs>): Prisma.PrismaPromise<GetMediaContentAggregateType<T>>;
    /**
     * Group by MediaContent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaContentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends MediaContentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MediaContentGroupByArgs['orderBy'];
    } : {
        orderBy?: MediaContentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MediaContentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediaContentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the MediaContent model
     */
    readonly fields: MediaContentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for MediaContent.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__MediaContentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    media<T extends Prisma.MediaAssetDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MediaAssetDefaultArgs<ExtArgs>>): Prisma.Prisma__MediaAssetClient<runtime.Types.Result.GetResult<Prisma.$MediaAssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the MediaContent model
 */
export interface MediaContentFieldRefs {
    readonly mediaId: Prisma.FieldRef<"MediaContent", 'Int'>;
    readonly bytes: Prisma.FieldRef<"MediaContent", 'Bytes'>;
    readonly sha256: Prisma.FieldRef<"MediaContent", 'String'>;
}
/**
 * MediaContent findUnique
 */
export type MediaContentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MediaContent to fetch.
     */
    where: Prisma.MediaContentWhereUniqueInput;
};
/**
 * MediaContent findUniqueOrThrow
 */
export type MediaContentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MediaContent to fetch.
     */
    where: Prisma.MediaContentWhereUniqueInput;
};
/**
 * MediaContent findFirst
 */
export type MediaContentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MediaContent to fetch.
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaContents to fetch.
     */
    orderBy?: Prisma.MediaContentOrderByWithRelationInput | Prisma.MediaContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaContents.
     */
    cursor?: Prisma.MediaContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaContents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaContents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaContents.
     */
    distinct?: Prisma.MediaContentScalarFieldEnum | Prisma.MediaContentScalarFieldEnum[];
};
/**
 * MediaContent findFirstOrThrow
 */
export type MediaContentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MediaContent to fetch.
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaContents to fetch.
     */
    orderBy?: Prisma.MediaContentOrderByWithRelationInput | Prisma.MediaContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for MediaContents.
     */
    cursor?: Prisma.MediaContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaContents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaContents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaContents.
     */
    distinct?: Prisma.MediaContentScalarFieldEnum | Prisma.MediaContentScalarFieldEnum[];
};
/**
 * MediaContent findMany
 */
export type MediaContentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which MediaContents to fetch.
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of MediaContents to fetch.
     */
    orderBy?: Prisma.MediaContentOrderByWithRelationInput | Prisma.MediaContentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing MediaContents.
     */
    cursor?: Prisma.MediaContentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` MediaContents from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` MediaContents.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of MediaContents.
     */
    distinct?: Prisma.MediaContentScalarFieldEnum | Prisma.MediaContentScalarFieldEnum[];
};
/**
 * MediaContent create
 */
export type MediaContentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a MediaContent.
     */
    data: Prisma.XOR<Prisma.MediaContentCreateInput, Prisma.MediaContentUncheckedCreateInput>;
};
/**
 * MediaContent createMany
 */
export type MediaContentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many MediaContents.
     */
    data: Prisma.MediaContentCreateManyInput | Prisma.MediaContentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * MediaContent createManyAndReturn
 */
export type MediaContentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaContent
     */
    select?: Prisma.MediaContentSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaContent
     */
    omit?: Prisma.MediaContentOmit<ExtArgs> | null;
    /**
     * The data used to create many MediaContents.
     */
    data: Prisma.MediaContentCreateManyInput | Prisma.MediaContentCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaContentIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * MediaContent update
 */
export type MediaContentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a MediaContent.
     */
    data: Prisma.XOR<Prisma.MediaContentUpdateInput, Prisma.MediaContentUncheckedUpdateInput>;
    /**
     * Choose, which MediaContent to update.
     */
    where: Prisma.MediaContentWhereUniqueInput;
};
/**
 * MediaContent updateMany
 */
export type MediaContentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update MediaContents.
     */
    data: Prisma.XOR<Prisma.MediaContentUpdateManyMutationInput, Prisma.MediaContentUncheckedUpdateManyInput>;
    /**
     * Filter which MediaContents to update
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * Limit how many MediaContents to update.
     */
    limit?: number;
};
/**
 * MediaContent updateManyAndReturn
 */
export type MediaContentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MediaContent
     */
    select?: Prisma.MediaContentSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the MediaContent
     */
    omit?: Prisma.MediaContentOmit<ExtArgs> | null;
    /**
     * The data used to update MediaContents.
     */
    data: Prisma.XOR<Prisma.MediaContentUpdateManyMutationInput, Prisma.MediaContentUncheckedUpdateManyInput>;
    /**
     * Filter which MediaContents to update
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * Limit how many MediaContents to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MediaContentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * MediaContent upsert
 */
export type MediaContentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the MediaContent to update in case it exists.
     */
    where: Prisma.MediaContentWhereUniqueInput;
    /**
     * In case the MediaContent found by the `where` argument doesn't exist, create a new MediaContent with this data.
     */
    create: Prisma.XOR<Prisma.MediaContentCreateInput, Prisma.MediaContentUncheckedCreateInput>;
    /**
     * In case the MediaContent was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.MediaContentUpdateInput, Prisma.MediaContentUncheckedUpdateInput>;
};
/**
 * MediaContent delete
 */
export type MediaContentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which MediaContent to delete.
     */
    where: Prisma.MediaContentWhereUniqueInput;
};
/**
 * MediaContent deleteMany
 */
export type MediaContentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which MediaContents to delete
     */
    where?: Prisma.MediaContentWhereInput;
    /**
     * Limit how many MediaContents to delete.
     */
    limit?: number;
};
/**
 * MediaContent without action
 */
export type MediaContentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=MediaContent.d.ts.map