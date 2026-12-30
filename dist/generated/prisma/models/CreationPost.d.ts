import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model CreationPost
 *
 */
export type CreationPostModel = runtime.Types.Result.DefaultSelection<Prisma.$CreationPostPayload>;
export type AggregateCreationPost = {
    _count: CreationPostCountAggregateOutputType | null;
    _avg: CreationPostAvgAggregateOutputType | null;
    _sum: CreationPostSumAggregateOutputType | null;
    _min: CreationPostMinAggregateOutputType | null;
    _max: CreationPostMaxAggregateOutputType | null;
};
export type CreationPostAvgAggregateOutputType = {
    id: number | null;
};
export type CreationPostSumAggregateOutputType = {
    id: number | null;
};
export type CreationPostMinAggregateOutputType = {
    id: number | null;
    platform: string | null;
    externalId: string | null;
    sourceUrl: string | null;
    publishedAt: Date | null;
    deletedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CreationPostMaxAggregateOutputType = {
    id: number | null;
    platform: string | null;
    externalId: string | null;
    sourceUrl: string | null;
    publishedAt: Date | null;
    deletedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type CreationPostCountAggregateOutputType = {
    id: number;
    platform: number;
    externalId: number;
    sourceUrl: number;
    publishedAt: number;
    payload: number;
    deletedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type CreationPostAvgAggregateInputType = {
    id?: true;
};
export type CreationPostSumAggregateInputType = {
    id?: true;
};
export type CreationPostMinAggregateInputType = {
    id?: true;
    platform?: true;
    externalId?: true;
    sourceUrl?: true;
    publishedAt?: true;
    deletedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CreationPostMaxAggregateInputType = {
    id?: true;
    platform?: true;
    externalId?: true;
    sourceUrl?: true;
    publishedAt?: true;
    deletedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type CreationPostCountAggregateInputType = {
    id?: true;
    platform?: true;
    externalId?: true;
    sourceUrl?: true;
    publishedAt?: true;
    payload?: true;
    deletedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type CreationPostAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CreationPost to aggregate.
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationPosts to fetch.
     */
    orderBy?: Prisma.CreationPostOrderByWithRelationInput | Prisma.CreationPostOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CreationPostWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationPosts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationPosts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned CreationPosts
    **/
    _count?: true | CreationPostCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CreationPostAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CreationPostSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CreationPostMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CreationPostMaxAggregateInputType;
};
export type GetCreationPostAggregateType<T extends CreationPostAggregateArgs> = {
    [P in keyof T & keyof AggregateCreationPost]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCreationPost[P]> : Prisma.GetScalarType<T[P], AggregateCreationPost[P]>;
};
export type CreationPostGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreationPostWhereInput;
    orderBy?: Prisma.CreationPostOrderByWithAggregationInput | Prisma.CreationPostOrderByWithAggregationInput[];
    by: Prisma.CreationPostScalarFieldEnum[] | Prisma.CreationPostScalarFieldEnum;
    having?: Prisma.CreationPostScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CreationPostCountAggregateInputType | true;
    _avg?: CreationPostAvgAggregateInputType;
    _sum?: CreationPostSumAggregateInputType;
    _min?: CreationPostMinAggregateInputType;
    _max?: CreationPostMaxAggregateInputType;
};
export type CreationPostGroupByOutputType = {
    id: number;
    platform: string;
    externalId: string;
    sourceUrl: string;
    publishedAt: Date;
    payload: runtime.JsonValue;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: CreationPostCountAggregateOutputType | null;
    _avg: CreationPostAvgAggregateOutputType | null;
    _sum: CreationPostSumAggregateOutputType | null;
    _min: CreationPostMinAggregateOutputType | null;
    _max: CreationPostMaxAggregateOutputType | null;
};
export type GetCreationPostGroupByPayload<T extends CreationPostGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CreationPostGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CreationPostGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CreationPostGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CreationPostGroupByOutputType[P]>;
}>>;
export type CreationPostWhereInput = {
    AND?: Prisma.CreationPostWhereInput | Prisma.CreationPostWhereInput[];
    OR?: Prisma.CreationPostWhereInput[];
    NOT?: Prisma.CreationPostWhereInput | Prisma.CreationPostWhereInput[];
    id?: Prisma.IntFilter<"CreationPost"> | number;
    platform?: Prisma.StringFilter<"CreationPost"> | string;
    externalId?: Prisma.StringFilter<"CreationPost"> | string;
    sourceUrl?: Prisma.StringFilter<"CreationPost"> | string;
    publishedAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
    payload?: Prisma.JsonFilter<"CreationPost">;
    deletedAt?: Prisma.DateTimeNullableFilter<"CreationPost"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
};
export type CreationPostOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    platform?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    sourceUrl?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CreationPostWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    platform_externalId?: Prisma.CreationPostPlatformExternalIdCompoundUniqueInput;
    AND?: Prisma.CreationPostWhereInput | Prisma.CreationPostWhereInput[];
    OR?: Prisma.CreationPostWhereInput[];
    NOT?: Prisma.CreationPostWhereInput | Prisma.CreationPostWhereInput[];
    platform?: Prisma.StringFilter<"CreationPost"> | string;
    externalId?: Prisma.StringFilter<"CreationPost"> | string;
    sourceUrl?: Prisma.StringFilter<"CreationPost"> | string;
    publishedAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
    payload?: Prisma.JsonFilter<"CreationPost">;
    deletedAt?: Prisma.DateTimeNullableFilter<"CreationPost"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CreationPost"> | Date | string;
}, "id" | "platform_externalId">;
export type CreationPostOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    platform?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    sourceUrl?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.CreationPostCountOrderByAggregateInput;
    _avg?: Prisma.CreationPostAvgOrderByAggregateInput;
    _max?: Prisma.CreationPostMaxOrderByAggregateInput;
    _min?: Prisma.CreationPostMinOrderByAggregateInput;
    _sum?: Prisma.CreationPostSumOrderByAggregateInput;
};
export type CreationPostScalarWhereWithAggregatesInput = {
    AND?: Prisma.CreationPostScalarWhereWithAggregatesInput | Prisma.CreationPostScalarWhereWithAggregatesInput[];
    OR?: Prisma.CreationPostScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CreationPostScalarWhereWithAggregatesInput | Prisma.CreationPostScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"CreationPost"> | number;
    platform?: Prisma.StringWithAggregatesFilter<"CreationPost"> | string;
    externalId?: Prisma.StringWithAggregatesFilter<"CreationPost"> | string;
    sourceUrl?: Prisma.StringWithAggregatesFilter<"CreationPost"> | string;
    publishedAt?: Prisma.DateTimeWithAggregatesFilter<"CreationPost"> | Date | string;
    payload?: Prisma.JsonWithAggregatesFilter<"CreationPost">;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"CreationPost"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CreationPost"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"CreationPost"> | Date | string;
};
export type CreationPostCreateInput = {
    platform: string;
    externalId: string;
    sourceUrl: string;
    publishedAt: Date | string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CreationPostUncheckedCreateInput = {
    id?: number;
    platform: string;
    externalId: string;
    sourceUrl: string;
    publishedAt: Date | string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CreationPostUpdateInput = {
    platform?: Prisma.StringFieldUpdateOperationsInput | string;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreationPostUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    platform?: Prisma.StringFieldUpdateOperationsInput | string;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreationPostCreateManyInput = {
    id?: number;
    platform: string;
    externalId: string;
    sourceUrl: string;
    publishedAt: Date | string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type CreationPostUpdateManyMutationInput = {
    platform?: Prisma.StringFieldUpdateOperationsInput | string;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreationPostUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    platform?: Prisma.StringFieldUpdateOperationsInput | string;
    externalId?: Prisma.StringFieldUpdateOperationsInput | string;
    sourceUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    publishedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CreationPostPlatformExternalIdCompoundUniqueInput = {
    platform: string;
    externalId: string;
};
export type CreationPostCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    platform?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    sourceUrl?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CreationPostAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CreationPostMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    platform?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    sourceUrl?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CreationPostMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    platform?: Prisma.SortOrder;
    externalId?: Prisma.SortOrder;
    sourceUrl?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type CreationPostSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CreationPostSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    platform?: boolean;
    externalId?: boolean;
    sourceUrl?: boolean;
    publishedAt?: boolean;
    payload?: boolean;
    deletedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["creationPost"]>;
export type CreationPostSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    platform?: boolean;
    externalId?: boolean;
    sourceUrl?: boolean;
    publishedAt?: boolean;
    payload?: boolean;
    deletedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["creationPost"]>;
export type CreationPostSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    platform?: boolean;
    externalId?: boolean;
    sourceUrl?: boolean;
    publishedAt?: boolean;
    payload?: boolean;
    deletedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["creationPost"]>;
export type CreationPostSelectScalar = {
    id?: boolean;
    platform?: boolean;
    externalId?: boolean;
    sourceUrl?: boolean;
    publishedAt?: boolean;
    payload?: boolean;
    deletedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type CreationPostOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "platform" | "externalId" | "sourceUrl" | "publishedAt" | "payload" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["creationPost"]>;
export type $CreationPostPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CreationPost";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        platform: string;
        externalId: string;
        sourceUrl: string;
        publishedAt: Date;
        payload: runtime.JsonValue;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["creationPost"]>;
    composites: {};
};
export type CreationPostGetPayload<S extends boolean | null | undefined | CreationPostDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CreationPostPayload, S>;
export type CreationPostCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CreationPostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CreationPostCountAggregateInputType | true;
};
export interface CreationPostDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CreationPost'];
        meta: {
            name: 'CreationPost';
        };
    };
    /**
     * Find zero or one CreationPost that matches the filter.
     * @param {CreationPostFindUniqueArgs} args - Arguments to find a CreationPost
     * @example
     * // Get one CreationPost
     * const creationPost = await prisma.creationPost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CreationPostFindUniqueArgs>(args: Prisma.SelectSubset<T, CreationPostFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one CreationPost that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CreationPostFindUniqueOrThrowArgs} args - Arguments to find a CreationPost
     * @example
     * // Get one CreationPost
     * const creationPost = await prisma.creationPost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CreationPostFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CreationPostFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CreationPost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostFindFirstArgs} args - Arguments to find a CreationPost
     * @example
     * // Get one CreationPost
     * const creationPost = await prisma.creationPost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CreationPostFindFirstArgs>(args?: Prisma.SelectSubset<T, CreationPostFindFirstArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CreationPost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostFindFirstOrThrowArgs} args - Arguments to find a CreationPost
     * @example
     * // Get one CreationPost
     * const creationPost = await prisma.creationPost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CreationPostFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CreationPostFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more CreationPosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CreationPosts
     * const creationPosts = await prisma.creationPost.findMany()
     *
     * // Get first 10 CreationPosts
     * const creationPosts = await prisma.creationPost.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const creationPostWithIdOnly = await prisma.creationPost.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CreationPostFindManyArgs>(args?: Prisma.SelectSubset<T, CreationPostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a CreationPost.
     * @param {CreationPostCreateArgs} args - Arguments to create a CreationPost.
     * @example
     * // Create one CreationPost
     * const CreationPost = await prisma.creationPost.create({
     *   data: {
     *     // ... data to create a CreationPost
     *   }
     * })
     *
     */
    create<T extends CreationPostCreateArgs>(args: Prisma.SelectSubset<T, CreationPostCreateArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many CreationPosts.
     * @param {CreationPostCreateManyArgs} args - Arguments to create many CreationPosts.
     * @example
     * // Create many CreationPosts
     * const creationPost = await prisma.creationPost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CreationPostCreateManyArgs>(args?: Prisma.SelectSubset<T, CreationPostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many CreationPosts and returns the data saved in the database.
     * @param {CreationPostCreateManyAndReturnArgs} args - Arguments to create many CreationPosts.
     * @example
     * // Create many CreationPosts
     * const creationPost = await prisma.creationPost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many CreationPosts and only return the `id`
     * const creationPostWithIdOnly = await prisma.creationPost.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends CreationPostCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CreationPostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a CreationPost.
     * @param {CreationPostDeleteArgs} args - Arguments to delete one CreationPost.
     * @example
     * // Delete one CreationPost
     * const CreationPost = await prisma.creationPost.delete({
     *   where: {
     *     // ... filter to delete one CreationPost
     *   }
     * })
     *
     */
    delete<T extends CreationPostDeleteArgs>(args: Prisma.SelectSubset<T, CreationPostDeleteArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one CreationPost.
     * @param {CreationPostUpdateArgs} args - Arguments to update one CreationPost.
     * @example
     * // Update one CreationPost
     * const creationPost = await prisma.creationPost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CreationPostUpdateArgs>(args: Prisma.SelectSubset<T, CreationPostUpdateArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more CreationPosts.
     * @param {CreationPostDeleteManyArgs} args - Arguments to filter CreationPosts to delete.
     * @example
     * // Delete a few CreationPosts
     * const { count } = await prisma.creationPost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CreationPostDeleteManyArgs>(args?: Prisma.SelectSubset<T, CreationPostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CreationPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CreationPosts
     * const creationPost = await prisma.creationPost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CreationPostUpdateManyArgs>(args: Prisma.SelectSubset<T, CreationPostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CreationPosts and returns the data updated in the database.
     * @param {CreationPostUpdateManyAndReturnArgs} args - Arguments to update many CreationPosts.
     * @example
     * // Update many CreationPosts
     * const creationPost = await prisma.creationPost.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more CreationPosts and only return the `id`
     * const creationPostWithIdOnly = await prisma.creationPost.updateManyAndReturn({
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
    updateManyAndReturn<T extends CreationPostUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CreationPostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one CreationPost.
     * @param {CreationPostUpsertArgs} args - Arguments to update or create a CreationPost.
     * @example
     * // Update or create a CreationPost
     * const creationPost = await prisma.creationPost.upsert({
     *   create: {
     *     // ... data to create a CreationPost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CreationPost we want to update
     *   }
     * })
     */
    upsert<T extends CreationPostUpsertArgs>(args: Prisma.SelectSubset<T, CreationPostUpsertArgs<ExtArgs>>): Prisma.Prisma__CreationPostClient<runtime.Types.Result.GetResult<Prisma.$CreationPostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of CreationPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostCountArgs} args - Arguments to filter CreationPosts to count.
     * @example
     * // Count the number of CreationPosts
     * const count = await prisma.creationPost.count({
     *   where: {
     *     // ... the filter for the CreationPosts we want to count
     *   }
     * })
    **/
    count<T extends CreationPostCountArgs>(args?: Prisma.Subset<T, CreationPostCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CreationPostCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a CreationPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CreationPostAggregateArgs>(args: Prisma.Subset<T, CreationPostAggregateArgs>): Prisma.PrismaPromise<GetCreationPostAggregateType<T>>;
    /**
     * Group by CreationPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationPostGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CreationPostGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CreationPostGroupByArgs['orderBy'];
    } : {
        orderBy?: CreationPostGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CreationPostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCreationPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the CreationPost model
     */
    readonly fields: CreationPostFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for CreationPost.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CreationPostClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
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
 * Fields of the CreationPost model
 */
export interface CreationPostFieldRefs {
    readonly id: Prisma.FieldRef<"CreationPost", 'Int'>;
    readonly platform: Prisma.FieldRef<"CreationPost", 'String'>;
    readonly externalId: Prisma.FieldRef<"CreationPost", 'String'>;
    readonly sourceUrl: Prisma.FieldRef<"CreationPost", 'String'>;
    readonly publishedAt: Prisma.FieldRef<"CreationPost", 'DateTime'>;
    readonly payload: Prisma.FieldRef<"CreationPost", 'Json'>;
    readonly deletedAt: Prisma.FieldRef<"CreationPost", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"CreationPost", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"CreationPost", 'DateTime'>;
}
/**
 * CreationPost findUnique
 */
export type CreationPostFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter, which CreationPost to fetch.
     */
    where: Prisma.CreationPostWhereUniqueInput;
};
/**
 * CreationPost findUniqueOrThrow
 */
export type CreationPostFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter, which CreationPost to fetch.
     */
    where: Prisma.CreationPostWhereUniqueInput;
};
/**
 * CreationPost findFirst
 */
export type CreationPostFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter, which CreationPost to fetch.
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationPosts to fetch.
     */
    orderBy?: Prisma.CreationPostOrderByWithRelationInput | Prisma.CreationPostOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CreationPosts.
     */
    cursor?: Prisma.CreationPostWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationPosts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationPosts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationPosts.
     */
    distinct?: Prisma.CreationPostScalarFieldEnum | Prisma.CreationPostScalarFieldEnum[];
};
/**
 * CreationPost findFirstOrThrow
 */
export type CreationPostFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter, which CreationPost to fetch.
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationPosts to fetch.
     */
    orderBy?: Prisma.CreationPostOrderByWithRelationInput | Prisma.CreationPostOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CreationPosts.
     */
    cursor?: Prisma.CreationPostWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationPosts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationPosts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationPosts.
     */
    distinct?: Prisma.CreationPostScalarFieldEnum | Prisma.CreationPostScalarFieldEnum[];
};
/**
 * CreationPost findMany
 */
export type CreationPostFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter, which CreationPosts to fetch.
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationPosts to fetch.
     */
    orderBy?: Prisma.CreationPostOrderByWithRelationInput | Prisma.CreationPostOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing CreationPosts.
     */
    cursor?: Prisma.CreationPostWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationPosts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationPosts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationPosts.
     */
    distinct?: Prisma.CreationPostScalarFieldEnum | Prisma.CreationPostScalarFieldEnum[];
};
/**
 * CreationPost create
 */
export type CreationPostCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * The data needed to create a CreationPost.
     */
    data: Prisma.XOR<Prisma.CreationPostCreateInput, Prisma.CreationPostUncheckedCreateInput>;
};
/**
 * CreationPost createMany
 */
export type CreationPostCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many CreationPosts.
     */
    data: Prisma.CreationPostCreateManyInput | Prisma.CreationPostCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CreationPost createManyAndReturn
 */
export type CreationPostCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * The data used to create many CreationPosts.
     */
    data: Prisma.CreationPostCreateManyInput | Prisma.CreationPostCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CreationPost update
 */
export type CreationPostUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * The data needed to update a CreationPost.
     */
    data: Prisma.XOR<Prisma.CreationPostUpdateInput, Prisma.CreationPostUncheckedUpdateInput>;
    /**
     * Choose, which CreationPost to update.
     */
    where: Prisma.CreationPostWhereUniqueInput;
};
/**
 * CreationPost updateMany
 */
export type CreationPostUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update CreationPosts.
     */
    data: Prisma.XOR<Prisma.CreationPostUpdateManyMutationInput, Prisma.CreationPostUncheckedUpdateManyInput>;
    /**
     * Filter which CreationPosts to update
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * Limit how many CreationPosts to update.
     */
    limit?: number;
};
/**
 * CreationPost updateManyAndReturn
 */
export type CreationPostUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * The data used to update CreationPosts.
     */
    data: Prisma.XOR<Prisma.CreationPostUpdateManyMutationInput, Prisma.CreationPostUncheckedUpdateManyInput>;
    /**
     * Filter which CreationPosts to update
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * Limit how many CreationPosts to update.
     */
    limit?: number;
};
/**
 * CreationPost upsert
 */
export type CreationPostUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * The filter to search for the CreationPost to update in case it exists.
     */
    where: Prisma.CreationPostWhereUniqueInput;
    /**
     * In case the CreationPost found by the `where` argument doesn't exist, create a new CreationPost with this data.
     */
    create: Prisma.XOR<Prisma.CreationPostCreateInput, Prisma.CreationPostUncheckedCreateInput>;
    /**
     * In case the CreationPost was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CreationPostUpdateInput, Prisma.CreationPostUncheckedUpdateInput>;
};
/**
 * CreationPost delete
 */
export type CreationPostDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
    /**
     * Filter which CreationPost to delete.
     */
    where: Prisma.CreationPostWhereUniqueInput;
};
/**
 * CreationPost deleteMany
 */
export type CreationPostDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CreationPosts to delete
     */
    where?: Prisma.CreationPostWhereInput;
    /**
     * Limit how many CreationPosts to delete.
     */
    limit?: number;
};
/**
 * CreationPost without action
 */
export type CreationPostDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationPost
     */
    select?: Prisma.CreationPostSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationPost
     */
    omit?: Prisma.CreationPostOmit<ExtArgs> | null;
};
//# sourceMappingURL=CreationPost.d.ts.map