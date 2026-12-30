import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ActivitySnapshot
 *
 */
export type ActivitySnapshotModel = runtime.Types.Result.DefaultSelection<Prisma.$ActivitySnapshotPayload>;
export type AggregateActivitySnapshot = {
    _count: ActivitySnapshotCountAggregateOutputType | null;
    _min: ActivitySnapshotMinAggregateOutputType | null;
    _max: ActivitySnapshotMaxAggregateOutputType | null;
};
export type ActivitySnapshotMinAggregateOutputType = {
    source: string | null;
    updatedAt: Date | null;
};
export type ActivitySnapshotMaxAggregateOutputType = {
    source: string | null;
    updatedAt: Date | null;
};
export type ActivitySnapshotCountAggregateOutputType = {
    source: number;
    data: number;
    updatedAt: number;
    _all: number;
};
export type ActivitySnapshotMinAggregateInputType = {
    source?: true;
    updatedAt?: true;
};
export type ActivitySnapshotMaxAggregateInputType = {
    source?: true;
    updatedAt?: true;
};
export type ActivitySnapshotCountAggregateInputType = {
    source?: true;
    data?: true;
    updatedAt?: true;
    _all?: true;
};
export type ActivitySnapshotAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ActivitySnapshot to aggregate.
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActivitySnapshots to fetch.
     */
    orderBy?: Prisma.ActivitySnapshotOrderByWithRelationInput | Prisma.ActivitySnapshotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ActivitySnapshotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActivitySnapshots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActivitySnapshots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ActivitySnapshots
    **/
    _count?: true | ActivitySnapshotCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ActivitySnapshotMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ActivitySnapshotMaxAggregateInputType;
};
export type GetActivitySnapshotAggregateType<T extends ActivitySnapshotAggregateArgs> = {
    [P in keyof T & keyof AggregateActivitySnapshot]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateActivitySnapshot[P]> : Prisma.GetScalarType<T[P], AggregateActivitySnapshot[P]>;
};
export type ActivitySnapshotGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ActivitySnapshotWhereInput;
    orderBy?: Prisma.ActivitySnapshotOrderByWithAggregationInput | Prisma.ActivitySnapshotOrderByWithAggregationInput[];
    by: Prisma.ActivitySnapshotScalarFieldEnum[] | Prisma.ActivitySnapshotScalarFieldEnum;
    having?: Prisma.ActivitySnapshotScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ActivitySnapshotCountAggregateInputType | true;
    _min?: ActivitySnapshotMinAggregateInputType;
    _max?: ActivitySnapshotMaxAggregateInputType;
};
export type ActivitySnapshotGroupByOutputType = {
    source: string;
    data: runtime.JsonValue;
    updatedAt: Date;
    _count: ActivitySnapshotCountAggregateOutputType | null;
    _min: ActivitySnapshotMinAggregateOutputType | null;
    _max: ActivitySnapshotMaxAggregateOutputType | null;
};
export type GetActivitySnapshotGroupByPayload<T extends ActivitySnapshotGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ActivitySnapshotGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ActivitySnapshotGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ActivitySnapshotGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ActivitySnapshotGroupByOutputType[P]>;
}>>;
export type ActivitySnapshotWhereInput = {
    AND?: Prisma.ActivitySnapshotWhereInput | Prisma.ActivitySnapshotWhereInput[];
    OR?: Prisma.ActivitySnapshotWhereInput[];
    NOT?: Prisma.ActivitySnapshotWhereInput | Prisma.ActivitySnapshotWhereInput[];
    source?: Prisma.StringFilter<"ActivitySnapshot"> | string;
    data?: Prisma.JsonFilter<"ActivitySnapshot">;
    updatedAt?: Prisma.DateTimeFilter<"ActivitySnapshot"> | Date | string;
};
export type ActivitySnapshotOrderByWithRelationInput = {
    source?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ActivitySnapshotWhereUniqueInput = Prisma.AtLeast<{
    source?: string;
    AND?: Prisma.ActivitySnapshotWhereInput | Prisma.ActivitySnapshotWhereInput[];
    OR?: Prisma.ActivitySnapshotWhereInput[];
    NOT?: Prisma.ActivitySnapshotWhereInput | Prisma.ActivitySnapshotWhereInput[];
    data?: Prisma.JsonFilter<"ActivitySnapshot">;
    updatedAt?: Prisma.DateTimeFilter<"ActivitySnapshot"> | Date | string;
}, "source">;
export type ActivitySnapshotOrderByWithAggregationInput = {
    source?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ActivitySnapshotCountOrderByAggregateInput;
    _max?: Prisma.ActivitySnapshotMaxOrderByAggregateInput;
    _min?: Prisma.ActivitySnapshotMinOrderByAggregateInput;
};
export type ActivitySnapshotScalarWhereWithAggregatesInput = {
    AND?: Prisma.ActivitySnapshotScalarWhereWithAggregatesInput | Prisma.ActivitySnapshotScalarWhereWithAggregatesInput[];
    OR?: Prisma.ActivitySnapshotScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ActivitySnapshotScalarWhereWithAggregatesInput | Prisma.ActivitySnapshotScalarWhereWithAggregatesInput[];
    source?: Prisma.StringWithAggregatesFilter<"ActivitySnapshot"> | string;
    data?: Prisma.JsonWithAggregatesFilter<"ActivitySnapshot">;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ActivitySnapshot"> | Date | string;
};
export type ActivitySnapshotCreateInput = {
    source: string;
    data: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Date | string;
};
export type ActivitySnapshotUncheckedCreateInput = {
    source: string;
    data: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Date | string;
};
export type ActivitySnapshotUpdateInput = {
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActivitySnapshotUncheckedUpdateInput = {
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActivitySnapshotCreateManyInput = {
    source: string;
    data: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Date | string;
};
export type ActivitySnapshotUpdateManyMutationInput = {
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActivitySnapshotUncheckedUpdateManyInput = {
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    data?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ActivitySnapshotCountOrderByAggregateInput = {
    source?: Prisma.SortOrder;
    data?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ActivitySnapshotMaxOrderByAggregateInput = {
    source?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ActivitySnapshotMinOrderByAggregateInput = {
    source?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ActivitySnapshotSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    source?: boolean;
    data?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["activitySnapshot"]>;
export type ActivitySnapshotSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    source?: boolean;
    data?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["activitySnapshot"]>;
export type ActivitySnapshotSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    source?: boolean;
    data?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["activitySnapshot"]>;
export type ActivitySnapshotSelectScalar = {
    source?: boolean;
    data?: boolean;
    updatedAt?: boolean;
};
export type ActivitySnapshotOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"source" | "data" | "updatedAt", ExtArgs["result"]["activitySnapshot"]>;
export type $ActivitySnapshotPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ActivitySnapshot";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        source: string;
        data: runtime.JsonValue;
        updatedAt: Date;
    }, ExtArgs["result"]["activitySnapshot"]>;
    composites: {};
};
export type ActivitySnapshotGetPayload<S extends boolean | null | undefined | ActivitySnapshotDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload, S>;
export type ActivitySnapshotCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ActivitySnapshotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ActivitySnapshotCountAggregateInputType | true;
};
export interface ActivitySnapshotDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ActivitySnapshot'];
        meta: {
            name: 'ActivitySnapshot';
        };
    };
    /**
     * Find zero or one ActivitySnapshot that matches the filter.
     * @param {ActivitySnapshotFindUniqueArgs} args - Arguments to find a ActivitySnapshot
     * @example
     * // Get one ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActivitySnapshotFindUniqueArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ActivitySnapshot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ActivitySnapshotFindUniqueOrThrowArgs} args - Arguments to find a ActivitySnapshot
     * @example
     * // Get one ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActivitySnapshotFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ActivitySnapshot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotFindFirstArgs} args - Arguments to find a ActivitySnapshot
     * @example
     * // Get one ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActivitySnapshotFindFirstArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotFindFirstArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ActivitySnapshot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotFindFirstOrThrowArgs} args - Arguments to find a ActivitySnapshot
     * @example
     * // Get one ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActivitySnapshotFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ActivitySnapshots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActivitySnapshots
     * const activitySnapshots = await prisma.activitySnapshot.findMany()
     *
     * // Get first 10 ActivitySnapshots
     * const activitySnapshots = await prisma.activitySnapshot.findMany({ take: 10 })
     *
     * // Only select the `source`
     * const activitySnapshotWithSourceOnly = await prisma.activitySnapshot.findMany({ select: { source: true } })
     *
     */
    findMany<T extends ActivitySnapshotFindManyArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ActivitySnapshot.
     * @param {ActivitySnapshotCreateArgs} args - Arguments to create a ActivitySnapshot.
     * @example
     * // Create one ActivitySnapshot
     * const ActivitySnapshot = await prisma.activitySnapshot.create({
     *   data: {
     *     // ... data to create a ActivitySnapshot
     *   }
     * })
     *
     */
    create<T extends ActivitySnapshotCreateArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotCreateArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ActivitySnapshots.
     * @param {ActivitySnapshotCreateManyArgs} args - Arguments to create many ActivitySnapshots.
     * @example
     * // Create many ActivitySnapshots
     * const activitySnapshot = await prisma.activitySnapshot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ActivitySnapshotCreateManyArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ActivitySnapshots and returns the data saved in the database.
     * @param {ActivitySnapshotCreateManyAndReturnArgs} args - Arguments to create many ActivitySnapshots.
     * @example
     * // Create many ActivitySnapshots
     * const activitySnapshot = await prisma.activitySnapshot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ActivitySnapshots and only return the `source`
     * const activitySnapshotWithSourceOnly = await prisma.activitySnapshot.createManyAndReturn({
     *   select: { source: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ActivitySnapshotCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ActivitySnapshot.
     * @param {ActivitySnapshotDeleteArgs} args - Arguments to delete one ActivitySnapshot.
     * @example
     * // Delete one ActivitySnapshot
     * const ActivitySnapshot = await prisma.activitySnapshot.delete({
     *   where: {
     *     // ... filter to delete one ActivitySnapshot
     *   }
     * })
     *
     */
    delete<T extends ActivitySnapshotDeleteArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotDeleteArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ActivitySnapshot.
     * @param {ActivitySnapshotUpdateArgs} args - Arguments to update one ActivitySnapshot.
     * @example
     * // Update one ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ActivitySnapshotUpdateArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotUpdateArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ActivitySnapshots.
     * @param {ActivitySnapshotDeleteManyArgs} args - Arguments to filter ActivitySnapshots to delete.
     * @example
     * // Delete a few ActivitySnapshots
     * const { count } = await prisma.activitySnapshot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ActivitySnapshotDeleteManyArgs>(args?: Prisma.SelectSubset<T, ActivitySnapshotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ActivitySnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActivitySnapshots
     * const activitySnapshot = await prisma.activitySnapshot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ActivitySnapshotUpdateManyArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ActivitySnapshots and returns the data updated in the database.
     * @param {ActivitySnapshotUpdateManyAndReturnArgs} args - Arguments to update many ActivitySnapshots.
     * @example
     * // Update many ActivitySnapshots
     * const activitySnapshot = await prisma.activitySnapshot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ActivitySnapshots and only return the `source`
     * const activitySnapshotWithSourceOnly = await prisma.activitySnapshot.updateManyAndReturn({
     *   select: { source: true },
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
    updateManyAndReturn<T extends ActivitySnapshotUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ActivitySnapshot.
     * @param {ActivitySnapshotUpsertArgs} args - Arguments to update or create a ActivitySnapshot.
     * @example
     * // Update or create a ActivitySnapshot
     * const activitySnapshot = await prisma.activitySnapshot.upsert({
     *   create: {
     *     // ... data to create a ActivitySnapshot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActivitySnapshot we want to update
     *   }
     * })
     */
    upsert<T extends ActivitySnapshotUpsertArgs>(args: Prisma.SelectSubset<T, ActivitySnapshotUpsertArgs<ExtArgs>>): Prisma.Prisma__ActivitySnapshotClient<runtime.Types.Result.GetResult<Prisma.$ActivitySnapshotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ActivitySnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotCountArgs} args - Arguments to filter ActivitySnapshots to count.
     * @example
     * // Count the number of ActivitySnapshots
     * const count = await prisma.activitySnapshot.count({
     *   where: {
     *     // ... the filter for the ActivitySnapshots we want to count
     *   }
     * })
    **/
    count<T extends ActivitySnapshotCountArgs>(args?: Prisma.Subset<T, ActivitySnapshotCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ActivitySnapshotCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ActivitySnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ActivitySnapshotAggregateArgs>(args: Prisma.Subset<T, ActivitySnapshotAggregateArgs>): Prisma.PrismaPromise<GetActivitySnapshotAggregateType<T>>;
    /**
     * Group by ActivitySnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivitySnapshotGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ActivitySnapshotGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ActivitySnapshotGroupByArgs['orderBy'];
    } : {
        orderBy?: ActivitySnapshotGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ActivitySnapshotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivitySnapshotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ActivitySnapshot model
     */
    readonly fields: ActivitySnapshotFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ActivitySnapshot.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ActivitySnapshotClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the ActivitySnapshot model
 */
export interface ActivitySnapshotFieldRefs {
    readonly source: Prisma.FieldRef<"ActivitySnapshot", 'String'>;
    readonly data: Prisma.FieldRef<"ActivitySnapshot", 'Json'>;
    readonly updatedAt: Prisma.FieldRef<"ActivitySnapshot", 'DateTime'>;
}
/**
 * ActivitySnapshot findUnique
 */
export type ActivitySnapshotFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter, which ActivitySnapshot to fetch.
     */
    where: Prisma.ActivitySnapshotWhereUniqueInput;
};
/**
 * ActivitySnapshot findUniqueOrThrow
 */
export type ActivitySnapshotFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter, which ActivitySnapshot to fetch.
     */
    where: Prisma.ActivitySnapshotWhereUniqueInput;
};
/**
 * ActivitySnapshot findFirst
 */
export type ActivitySnapshotFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter, which ActivitySnapshot to fetch.
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActivitySnapshots to fetch.
     */
    orderBy?: Prisma.ActivitySnapshotOrderByWithRelationInput | Prisma.ActivitySnapshotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ActivitySnapshots.
     */
    cursor?: Prisma.ActivitySnapshotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActivitySnapshots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActivitySnapshots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActivitySnapshots.
     */
    distinct?: Prisma.ActivitySnapshotScalarFieldEnum | Prisma.ActivitySnapshotScalarFieldEnum[];
};
/**
 * ActivitySnapshot findFirstOrThrow
 */
export type ActivitySnapshotFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter, which ActivitySnapshot to fetch.
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActivitySnapshots to fetch.
     */
    orderBy?: Prisma.ActivitySnapshotOrderByWithRelationInput | Prisma.ActivitySnapshotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ActivitySnapshots.
     */
    cursor?: Prisma.ActivitySnapshotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActivitySnapshots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActivitySnapshots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActivitySnapshots.
     */
    distinct?: Prisma.ActivitySnapshotScalarFieldEnum | Prisma.ActivitySnapshotScalarFieldEnum[];
};
/**
 * ActivitySnapshot findMany
 */
export type ActivitySnapshotFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter, which ActivitySnapshots to fetch.
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ActivitySnapshots to fetch.
     */
    orderBy?: Prisma.ActivitySnapshotOrderByWithRelationInput | Prisma.ActivitySnapshotOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ActivitySnapshots.
     */
    cursor?: Prisma.ActivitySnapshotWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ActivitySnapshots from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ActivitySnapshots.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ActivitySnapshots.
     */
    distinct?: Prisma.ActivitySnapshotScalarFieldEnum | Prisma.ActivitySnapshotScalarFieldEnum[];
};
/**
 * ActivitySnapshot create
 */
export type ActivitySnapshotCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * The data needed to create a ActivitySnapshot.
     */
    data: Prisma.XOR<Prisma.ActivitySnapshotCreateInput, Prisma.ActivitySnapshotUncheckedCreateInput>;
};
/**
 * ActivitySnapshot createMany
 */
export type ActivitySnapshotCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActivitySnapshots.
     */
    data: Prisma.ActivitySnapshotCreateManyInput | Prisma.ActivitySnapshotCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ActivitySnapshot createManyAndReturn
 */
export type ActivitySnapshotCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * The data used to create many ActivitySnapshots.
     */
    data: Prisma.ActivitySnapshotCreateManyInput | Prisma.ActivitySnapshotCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ActivitySnapshot update
 */
export type ActivitySnapshotUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * The data needed to update a ActivitySnapshot.
     */
    data: Prisma.XOR<Prisma.ActivitySnapshotUpdateInput, Prisma.ActivitySnapshotUncheckedUpdateInput>;
    /**
     * Choose, which ActivitySnapshot to update.
     */
    where: Prisma.ActivitySnapshotWhereUniqueInput;
};
/**
 * ActivitySnapshot updateMany
 */
export type ActivitySnapshotUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ActivitySnapshots.
     */
    data: Prisma.XOR<Prisma.ActivitySnapshotUpdateManyMutationInput, Prisma.ActivitySnapshotUncheckedUpdateManyInput>;
    /**
     * Filter which ActivitySnapshots to update
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * Limit how many ActivitySnapshots to update.
     */
    limit?: number;
};
/**
 * ActivitySnapshot updateManyAndReturn
 */
export type ActivitySnapshotUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * The data used to update ActivitySnapshots.
     */
    data: Prisma.XOR<Prisma.ActivitySnapshotUpdateManyMutationInput, Prisma.ActivitySnapshotUncheckedUpdateManyInput>;
    /**
     * Filter which ActivitySnapshots to update
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * Limit how many ActivitySnapshots to update.
     */
    limit?: number;
};
/**
 * ActivitySnapshot upsert
 */
export type ActivitySnapshotUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * The filter to search for the ActivitySnapshot to update in case it exists.
     */
    where: Prisma.ActivitySnapshotWhereUniqueInput;
    /**
     * In case the ActivitySnapshot found by the `where` argument doesn't exist, create a new ActivitySnapshot with this data.
     */
    create: Prisma.XOR<Prisma.ActivitySnapshotCreateInput, Prisma.ActivitySnapshotUncheckedCreateInput>;
    /**
     * In case the ActivitySnapshot was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ActivitySnapshotUpdateInput, Prisma.ActivitySnapshotUncheckedUpdateInput>;
};
/**
 * ActivitySnapshot delete
 */
export type ActivitySnapshotDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
    /**
     * Filter which ActivitySnapshot to delete.
     */
    where: Prisma.ActivitySnapshotWhereUniqueInput;
};
/**
 * ActivitySnapshot deleteMany
 */
export type ActivitySnapshotDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ActivitySnapshots to delete
     */
    where?: Prisma.ActivitySnapshotWhereInput;
    /**
     * Limit how many ActivitySnapshots to delete.
     */
    limit?: number;
};
/**
 * ActivitySnapshot without action
 */
export type ActivitySnapshotDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivitySnapshot
     */
    select?: Prisma.ActivitySnapshotSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ActivitySnapshot
     */
    omit?: Prisma.ActivitySnapshotOmit<ExtArgs> | null;
};
//# sourceMappingURL=ActivitySnapshot.d.ts.map