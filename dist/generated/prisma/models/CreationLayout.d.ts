import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model CreationLayout
 *
 */
export type CreationLayoutModel = runtime.Types.Result.DefaultSelection<Prisma.$CreationLayoutPayload>;
export type AggregateCreationLayout = {
    _count: CreationLayoutCountAggregateOutputType | null;
    _avg: CreationLayoutAvgAggregateOutputType | null;
    _sum: CreationLayoutSumAggregateOutputType | null;
    _min: CreationLayoutMinAggregateOutputType | null;
    _max: CreationLayoutMaxAggregateOutputType | null;
};
export type CreationLayoutAvgAggregateOutputType = {
    id: number | null;
    revision: number | null;
};
export type CreationLayoutSumAggregateOutputType = {
    id: number | null;
    revision: number | null;
};
export type CreationLayoutMinAggregateOutputType = {
    id: number | null;
    revision: number | null;
};
export type CreationLayoutMaxAggregateOutputType = {
    id: number | null;
    revision: number | null;
};
export type CreationLayoutCountAggregateOutputType = {
    id: number;
    revision: number;
    config: number;
    _all: number;
};
export type CreationLayoutAvgAggregateInputType = {
    id?: true;
    revision?: true;
};
export type CreationLayoutSumAggregateInputType = {
    id?: true;
    revision?: true;
};
export type CreationLayoutMinAggregateInputType = {
    id?: true;
    revision?: true;
};
export type CreationLayoutMaxAggregateInputType = {
    id?: true;
    revision?: true;
};
export type CreationLayoutCountAggregateInputType = {
    id?: true;
    revision?: true;
    config?: true;
    _all?: true;
};
export type CreationLayoutAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CreationLayout to aggregate.
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationLayouts to fetch.
     */
    orderBy?: Prisma.CreationLayoutOrderByWithRelationInput | Prisma.CreationLayoutOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.CreationLayoutWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationLayouts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationLayouts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned CreationLayouts
    **/
    _count?: true | CreationLayoutCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: CreationLayoutAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: CreationLayoutSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: CreationLayoutMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: CreationLayoutMaxAggregateInputType;
};
export type GetCreationLayoutAggregateType<T extends CreationLayoutAggregateArgs> = {
    [P in keyof T & keyof AggregateCreationLayout]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCreationLayout[P]> : Prisma.GetScalarType<T[P], AggregateCreationLayout[P]>;
};
export type CreationLayoutGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CreationLayoutWhereInput;
    orderBy?: Prisma.CreationLayoutOrderByWithAggregationInput | Prisma.CreationLayoutOrderByWithAggregationInput[];
    by: Prisma.CreationLayoutScalarFieldEnum[] | Prisma.CreationLayoutScalarFieldEnum;
    having?: Prisma.CreationLayoutScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CreationLayoutCountAggregateInputType | true;
    _avg?: CreationLayoutAvgAggregateInputType;
    _sum?: CreationLayoutSumAggregateInputType;
    _min?: CreationLayoutMinAggregateInputType;
    _max?: CreationLayoutMaxAggregateInputType;
};
export type CreationLayoutGroupByOutputType = {
    id: number;
    revision: number;
    config: runtime.JsonValue;
    _count: CreationLayoutCountAggregateOutputType | null;
    _avg: CreationLayoutAvgAggregateOutputType | null;
    _sum: CreationLayoutSumAggregateOutputType | null;
    _min: CreationLayoutMinAggregateOutputType | null;
    _max: CreationLayoutMaxAggregateOutputType | null;
};
export type GetCreationLayoutGroupByPayload<T extends CreationLayoutGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CreationLayoutGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CreationLayoutGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CreationLayoutGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CreationLayoutGroupByOutputType[P]>;
}>>;
export type CreationLayoutWhereInput = {
    AND?: Prisma.CreationLayoutWhereInput | Prisma.CreationLayoutWhereInput[];
    OR?: Prisma.CreationLayoutWhereInput[];
    NOT?: Prisma.CreationLayoutWhereInput | Prisma.CreationLayoutWhereInput[];
    id?: Prisma.IntFilter<"CreationLayout"> | number;
    revision?: Prisma.IntFilter<"CreationLayout"> | number;
    config?: Prisma.JsonFilter<"CreationLayout">;
};
export type CreationLayoutOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
    config?: Prisma.SortOrder;
};
export type CreationLayoutWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.CreationLayoutWhereInput | Prisma.CreationLayoutWhereInput[];
    OR?: Prisma.CreationLayoutWhereInput[];
    NOT?: Prisma.CreationLayoutWhereInput | Prisma.CreationLayoutWhereInput[];
    revision?: Prisma.IntFilter<"CreationLayout"> | number;
    config?: Prisma.JsonFilter<"CreationLayout">;
}, "id">;
export type CreationLayoutOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
    config?: Prisma.SortOrder;
    _count?: Prisma.CreationLayoutCountOrderByAggregateInput;
    _avg?: Prisma.CreationLayoutAvgOrderByAggregateInput;
    _max?: Prisma.CreationLayoutMaxOrderByAggregateInput;
    _min?: Prisma.CreationLayoutMinOrderByAggregateInput;
    _sum?: Prisma.CreationLayoutSumOrderByAggregateInput;
};
export type CreationLayoutScalarWhereWithAggregatesInput = {
    AND?: Prisma.CreationLayoutScalarWhereWithAggregatesInput | Prisma.CreationLayoutScalarWhereWithAggregatesInput[];
    OR?: Prisma.CreationLayoutScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CreationLayoutScalarWhereWithAggregatesInput | Prisma.CreationLayoutScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"CreationLayout"> | number;
    revision?: Prisma.IntWithAggregatesFilter<"CreationLayout"> | number;
    config?: Prisma.JsonWithAggregatesFilter<"CreationLayout">;
};
export type CreationLayoutCreateInput = {
    id?: number;
    revision?: number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutUncheckedCreateInput = {
    id?: number;
    revision?: number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    revision?: Prisma.IntFieldUpdateOperationsInput | number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    revision?: Prisma.IntFieldUpdateOperationsInput | number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutCreateManyInput = {
    id?: number;
    revision?: number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutUpdateManyMutationInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    revision?: Prisma.IntFieldUpdateOperationsInput | number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    revision?: Prisma.IntFieldUpdateOperationsInput | number;
    config?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
};
export type CreationLayoutCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
    config?: Prisma.SortOrder;
};
export type CreationLayoutAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
};
export type CreationLayoutMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
};
export type CreationLayoutMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
};
export type CreationLayoutSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    revision?: Prisma.SortOrder;
};
export type CreationLayoutSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    revision?: boolean;
    config?: boolean;
}, ExtArgs["result"]["creationLayout"]>;
export type CreationLayoutSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    revision?: boolean;
    config?: boolean;
}, ExtArgs["result"]["creationLayout"]>;
export type CreationLayoutSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    revision?: boolean;
    config?: boolean;
}, ExtArgs["result"]["creationLayout"]>;
export type CreationLayoutSelectScalar = {
    id?: boolean;
    revision?: boolean;
    config?: boolean;
};
export type CreationLayoutOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "revision" | "config", ExtArgs["result"]["creationLayout"]>;
export type $CreationLayoutPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CreationLayout";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        revision: number;
        config: runtime.JsonValue;
    }, ExtArgs["result"]["creationLayout"]>;
    composites: {};
};
export type CreationLayoutGetPayload<S extends boolean | null | undefined | CreationLayoutDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload, S>;
export type CreationLayoutCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CreationLayoutFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CreationLayoutCountAggregateInputType | true;
};
export interface CreationLayoutDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CreationLayout'];
        meta: {
            name: 'CreationLayout';
        };
    };
    /**
     * Find zero or one CreationLayout that matches the filter.
     * @param {CreationLayoutFindUniqueArgs} args - Arguments to find a CreationLayout
     * @example
     * // Get one CreationLayout
     * const creationLayout = await prisma.creationLayout.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CreationLayoutFindUniqueArgs>(args: Prisma.SelectSubset<T, CreationLayoutFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one CreationLayout that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CreationLayoutFindUniqueOrThrowArgs} args - Arguments to find a CreationLayout
     * @example
     * // Get one CreationLayout
     * const creationLayout = await prisma.creationLayout.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CreationLayoutFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CreationLayoutFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CreationLayout that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutFindFirstArgs} args - Arguments to find a CreationLayout
     * @example
     * // Get one CreationLayout
     * const creationLayout = await prisma.creationLayout.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CreationLayoutFindFirstArgs>(args?: Prisma.SelectSubset<T, CreationLayoutFindFirstArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first CreationLayout that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutFindFirstOrThrowArgs} args - Arguments to find a CreationLayout
     * @example
     * // Get one CreationLayout
     * const creationLayout = await prisma.creationLayout.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CreationLayoutFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CreationLayoutFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more CreationLayouts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CreationLayouts
     * const creationLayouts = await prisma.creationLayout.findMany()
     *
     * // Get first 10 CreationLayouts
     * const creationLayouts = await prisma.creationLayout.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const creationLayoutWithIdOnly = await prisma.creationLayout.findMany({ select: { id: true } })
     *
     */
    findMany<T extends CreationLayoutFindManyArgs>(args?: Prisma.SelectSubset<T, CreationLayoutFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a CreationLayout.
     * @param {CreationLayoutCreateArgs} args - Arguments to create a CreationLayout.
     * @example
     * // Create one CreationLayout
     * const CreationLayout = await prisma.creationLayout.create({
     *   data: {
     *     // ... data to create a CreationLayout
     *   }
     * })
     *
     */
    create<T extends CreationLayoutCreateArgs>(args: Prisma.SelectSubset<T, CreationLayoutCreateArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many CreationLayouts.
     * @param {CreationLayoutCreateManyArgs} args - Arguments to create many CreationLayouts.
     * @example
     * // Create many CreationLayouts
     * const creationLayout = await prisma.creationLayout.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends CreationLayoutCreateManyArgs>(args?: Prisma.SelectSubset<T, CreationLayoutCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many CreationLayouts and returns the data saved in the database.
     * @param {CreationLayoutCreateManyAndReturnArgs} args - Arguments to create many CreationLayouts.
     * @example
     * // Create many CreationLayouts
     * const creationLayout = await prisma.creationLayout.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many CreationLayouts and only return the `id`
     * const creationLayoutWithIdOnly = await prisma.creationLayout.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends CreationLayoutCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CreationLayoutCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a CreationLayout.
     * @param {CreationLayoutDeleteArgs} args - Arguments to delete one CreationLayout.
     * @example
     * // Delete one CreationLayout
     * const CreationLayout = await prisma.creationLayout.delete({
     *   where: {
     *     // ... filter to delete one CreationLayout
     *   }
     * })
     *
     */
    delete<T extends CreationLayoutDeleteArgs>(args: Prisma.SelectSubset<T, CreationLayoutDeleteArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one CreationLayout.
     * @param {CreationLayoutUpdateArgs} args - Arguments to update one CreationLayout.
     * @example
     * // Update one CreationLayout
     * const creationLayout = await prisma.creationLayout.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends CreationLayoutUpdateArgs>(args: Prisma.SelectSubset<T, CreationLayoutUpdateArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more CreationLayouts.
     * @param {CreationLayoutDeleteManyArgs} args - Arguments to filter CreationLayouts to delete.
     * @example
     * // Delete a few CreationLayouts
     * const { count } = await prisma.creationLayout.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends CreationLayoutDeleteManyArgs>(args?: Prisma.SelectSubset<T, CreationLayoutDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CreationLayouts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CreationLayouts
     * const creationLayout = await prisma.creationLayout.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends CreationLayoutUpdateManyArgs>(args: Prisma.SelectSubset<T, CreationLayoutUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more CreationLayouts and returns the data updated in the database.
     * @param {CreationLayoutUpdateManyAndReturnArgs} args - Arguments to update many CreationLayouts.
     * @example
     * // Update many CreationLayouts
     * const creationLayout = await prisma.creationLayout.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more CreationLayouts and only return the `id`
     * const creationLayoutWithIdOnly = await prisma.creationLayout.updateManyAndReturn({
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
    updateManyAndReturn<T extends CreationLayoutUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CreationLayoutUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one CreationLayout.
     * @param {CreationLayoutUpsertArgs} args - Arguments to update or create a CreationLayout.
     * @example
     * // Update or create a CreationLayout
     * const creationLayout = await prisma.creationLayout.upsert({
     *   create: {
     *     // ... data to create a CreationLayout
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CreationLayout we want to update
     *   }
     * })
     */
    upsert<T extends CreationLayoutUpsertArgs>(args: Prisma.SelectSubset<T, CreationLayoutUpsertArgs<ExtArgs>>): Prisma.Prisma__CreationLayoutClient<runtime.Types.Result.GetResult<Prisma.$CreationLayoutPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of CreationLayouts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutCountArgs} args - Arguments to filter CreationLayouts to count.
     * @example
     * // Count the number of CreationLayouts
     * const count = await prisma.creationLayout.count({
     *   where: {
     *     // ... the filter for the CreationLayouts we want to count
     *   }
     * })
    **/
    count<T extends CreationLayoutCountArgs>(args?: Prisma.Subset<T, CreationLayoutCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CreationLayoutCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a CreationLayout.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CreationLayoutAggregateArgs>(args: Prisma.Subset<T, CreationLayoutAggregateArgs>): Prisma.PrismaPromise<GetCreationLayoutAggregateType<T>>;
    /**
     * Group by CreationLayout.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreationLayoutGroupByArgs} args - Group by arguments.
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
    groupBy<T extends CreationLayoutGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CreationLayoutGroupByArgs['orderBy'];
    } : {
        orderBy?: CreationLayoutGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CreationLayoutGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCreationLayoutGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the CreationLayout model
     */
    readonly fields: CreationLayoutFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for CreationLayout.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__CreationLayoutClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the CreationLayout model
 */
export interface CreationLayoutFieldRefs {
    readonly id: Prisma.FieldRef<"CreationLayout", 'Int'>;
    readonly revision: Prisma.FieldRef<"CreationLayout", 'Int'>;
    readonly config: Prisma.FieldRef<"CreationLayout", 'Json'>;
}
/**
 * CreationLayout findUnique
 */
export type CreationLayoutFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter, which CreationLayout to fetch.
     */
    where: Prisma.CreationLayoutWhereUniqueInput;
};
/**
 * CreationLayout findUniqueOrThrow
 */
export type CreationLayoutFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter, which CreationLayout to fetch.
     */
    where: Prisma.CreationLayoutWhereUniqueInput;
};
/**
 * CreationLayout findFirst
 */
export type CreationLayoutFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter, which CreationLayout to fetch.
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationLayouts to fetch.
     */
    orderBy?: Prisma.CreationLayoutOrderByWithRelationInput | Prisma.CreationLayoutOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CreationLayouts.
     */
    cursor?: Prisma.CreationLayoutWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationLayouts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationLayouts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationLayouts.
     */
    distinct?: Prisma.CreationLayoutScalarFieldEnum | Prisma.CreationLayoutScalarFieldEnum[];
};
/**
 * CreationLayout findFirstOrThrow
 */
export type CreationLayoutFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter, which CreationLayout to fetch.
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationLayouts to fetch.
     */
    orderBy?: Prisma.CreationLayoutOrderByWithRelationInput | Prisma.CreationLayoutOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for CreationLayouts.
     */
    cursor?: Prisma.CreationLayoutWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationLayouts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationLayouts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationLayouts.
     */
    distinct?: Prisma.CreationLayoutScalarFieldEnum | Prisma.CreationLayoutScalarFieldEnum[];
};
/**
 * CreationLayout findMany
 */
export type CreationLayoutFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter, which CreationLayouts to fetch.
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of CreationLayouts to fetch.
     */
    orderBy?: Prisma.CreationLayoutOrderByWithRelationInput | Prisma.CreationLayoutOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing CreationLayouts.
     */
    cursor?: Prisma.CreationLayoutWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` CreationLayouts from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` CreationLayouts.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of CreationLayouts.
     */
    distinct?: Prisma.CreationLayoutScalarFieldEnum | Prisma.CreationLayoutScalarFieldEnum[];
};
/**
 * CreationLayout create
 */
export type CreationLayoutCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * The data needed to create a CreationLayout.
     */
    data?: Prisma.XOR<Prisma.CreationLayoutCreateInput, Prisma.CreationLayoutUncheckedCreateInput>;
};
/**
 * CreationLayout createMany
 */
export type CreationLayoutCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many CreationLayouts.
     */
    data: Prisma.CreationLayoutCreateManyInput | Prisma.CreationLayoutCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CreationLayout createManyAndReturn
 */
export type CreationLayoutCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * The data used to create many CreationLayouts.
     */
    data: Prisma.CreationLayoutCreateManyInput | Prisma.CreationLayoutCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * CreationLayout update
 */
export type CreationLayoutUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * The data needed to update a CreationLayout.
     */
    data: Prisma.XOR<Prisma.CreationLayoutUpdateInput, Prisma.CreationLayoutUncheckedUpdateInput>;
    /**
     * Choose, which CreationLayout to update.
     */
    where: Prisma.CreationLayoutWhereUniqueInput;
};
/**
 * CreationLayout updateMany
 */
export type CreationLayoutUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update CreationLayouts.
     */
    data: Prisma.XOR<Prisma.CreationLayoutUpdateManyMutationInput, Prisma.CreationLayoutUncheckedUpdateManyInput>;
    /**
     * Filter which CreationLayouts to update
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * Limit how many CreationLayouts to update.
     */
    limit?: number;
};
/**
 * CreationLayout updateManyAndReturn
 */
export type CreationLayoutUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * The data used to update CreationLayouts.
     */
    data: Prisma.XOR<Prisma.CreationLayoutUpdateManyMutationInput, Prisma.CreationLayoutUncheckedUpdateManyInput>;
    /**
     * Filter which CreationLayouts to update
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * Limit how many CreationLayouts to update.
     */
    limit?: number;
};
/**
 * CreationLayout upsert
 */
export type CreationLayoutUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * The filter to search for the CreationLayout to update in case it exists.
     */
    where: Prisma.CreationLayoutWhereUniqueInput;
    /**
     * In case the CreationLayout found by the `where` argument doesn't exist, create a new CreationLayout with this data.
     */
    create: Prisma.XOR<Prisma.CreationLayoutCreateInput, Prisma.CreationLayoutUncheckedCreateInput>;
    /**
     * In case the CreationLayout was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.CreationLayoutUpdateInput, Prisma.CreationLayoutUncheckedUpdateInput>;
};
/**
 * CreationLayout delete
 */
export type CreationLayoutDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
    /**
     * Filter which CreationLayout to delete.
     */
    where: Prisma.CreationLayoutWhereUniqueInput;
};
/**
 * CreationLayout deleteMany
 */
export type CreationLayoutDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which CreationLayouts to delete
     */
    where?: Prisma.CreationLayoutWhereInput;
    /**
     * Limit how many CreationLayouts to delete.
     */
    limit?: number;
};
/**
 * CreationLayout without action
 */
export type CreationLayoutDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreationLayout
     */
    select?: Prisma.CreationLayoutSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CreationLayout
     */
    omit?: Prisma.CreationLayoutOmit<ExtArgs> | null;
};
//# sourceMappingURL=CreationLayout.d.ts.map