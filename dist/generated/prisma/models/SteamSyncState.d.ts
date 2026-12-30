import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model SteamSyncState
 *
 */
export type SteamSyncStateModel = runtime.Types.Result.DefaultSelection<Prisma.$SteamSyncStatePayload>;
export type AggregateSteamSyncState = {
    _count: SteamSyncStateCountAggregateOutputType | null;
    _avg: SteamSyncStateAvgAggregateOutputType | null;
    _sum: SteamSyncStateSumAggregateOutputType | null;
    _min: SteamSyncStateMinAggregateOutputType | null;
    _max: SteamSyncStateMaxAggregateOutputType | null;
};
export type SteamSyncStateAvgAggregateOutputType = {
    id: number | null;
    failureCount: number | null;
    gameCount: number | null;
};
export type SteamSyncStateSumAggregateOutputType = {
    id: number | null;
    failureCount: number | null;
    gameCount: number | null;
};
export type SteamSyncStateMinAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    lastAttemptAt: Date | null;
    lastSuccessAt: Date | null;
    nextSyncAt: Date | null;
    leaseToken: string | null;
    leaseUntil: Date | null;
    lastErrorCode: string | null;
    failureCount: number | null;
    libraryVisible: boolean | null;
    gameCount: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SteamSyncStateMaxAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    lastAttemptAt: Date | null;
    lastSuccessAt: Date | null;
    nextSyncAt: Date | null;
    leaseToken: string | null;
    leaseUntil: Date | null;
    lastErrorCode: string | null;
    failureCount: number | null;
    libraryVisible: boolean | null;
    gameCount: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SteamSyncStateCountAggregateOutputType = {
    id: number;
    steamId: number;
    lastAttemptAt: number;
    lastSuccessAt: number;
    nextSyncAt: number;
    leaseToken: number;
    leaseUntil: number;
    lastErrorCode: number;
    failureCount: number;
    libraryVisible: number;
    gameCount: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SteamSyncStateAvgAggregateInputType = {
    id?: true;
    failureCount?: true;
    gameCount?: true;
};
export type SteamSyncStateSumAggregateInputType = {
    id?: true;
    failureCount?: true;
    gameCount?: true;
};
export type SteamSyncStateMinAggregateInputType = {
    id?: true;
    steamId?: true;
    lastAttemptAt?: true;
    lastSuccessAt?: true;
    nextSyncAt?: true;
    leaseToken?: true;
    leaseUntil?: true;
    lastErrorCode?: true;
    failureCount?: true;
    libraryVisible?: true;
    gameCount?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SteamSyncStateMaxAggregateInputType = {
    id?: true;
    steamId?: true;
    lastAttemptAt?: true;
    lastSuccessAt?: true;
    nextSyncAt?: true;
    leaseToken?: true;
    leaseUntil?: true;
    lastErrorCode?: true;
    failureCount?: true;
    libraryVisible?: true;
    gameCount?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SteamSyncStateCountAggregateInputType = {
    id?: true;
    steamId?: true;
    lastAttemptAt?: true;
    lastSuccessAt?: true;
    nextSyncAt?: true;
    leaseToken?: true;
    leaseUntil?: true;
    lastErrorCode?: true;
    failureCount?: true;
    libraryVisible?: true;
    gameCount?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SteamSyncStateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SteamSyncState to aggregate.
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamSyncStates to fetch.
     */
    orderBy?: Prisma.SteamSyncStateOrderByWithRelationInput | Prisma.SteamSyncStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SteamSyncStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamSyncStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamSyncStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SteamSyncStates
    **/
    _count?: true | SteamSyncStateCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: SteamSyncStateAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: SteamSyncStateSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SteamSyncStateMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SteamSyncStateMaxAggregateInputType;
};
export type GetSteamSyncStateAggregateType<T extends SteamSyncStateAggregateArgs> = {
    [P in keyof T & keyof AggregateSteamSyncState]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSteamSyncState[P]> : Prisma.GetScalarType<T[P], AggregateSteamSyncState[P]>;
};
export type SteamSyncStateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamSyncStateWhereInput;
    orderBy?: Prisma.SteamSyncStateOrderByWithAggregationInput | Prisma.SteamSyncStateOrderByWithAggregationInput[];
    by: Prisma.SteamSyncStateScalarFieldEnum[] | Prisma.SteamSyncStateScalarFieldEnum;
    having?: Prisma.SteamSyncStateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SteamSyncStateCountAggregateInputType | true;
    _avg?: SteamSyncStateAvgAggregateInputType;
    _sum?: SteamSyncStateSumAggregateInputType;
    _min?: SteamSyncStateMinAggregateInputType;
    _max?: SteamSyncStateMaxAggregateInputType;
};
export type SteamSyncStateGroupByOutputType = {
    id: number;
    steamId: string;
    lastAttemptAt: Date | null;
    lastSuccessAt: Date | null;
    nextSyncAt: Date;
    leaseToken: string | null;
    leaseUntil: Date | null;
    lastErrorCode: string | null;
    failureCount: number;
    libraryVisible: boolean;
    gameCount: number;
    createdAt: Date;
    updatedAt: Date;
    _count: SteamSyncStateCountAggregateOutputType | null;
    _avg: SteamSyncStateAvgAggregateOutputType | null;
    _sum: SteamSyncStateSumAggregateOutputType | null;
    _min: SteamSyncStateMinAggregateOutputType | null;
    _max: SteamSyncStateMaxAggregateOutputType | null;
};
export type GetSteamSyncStateGroupByPayload<T extends SteamSyncStateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SteamSyncStateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SteamSyncStateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SteamSyncStateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SteamSyncStateGroupByOutputType[P]>;
}>>;
export type SteamSyncStateWhereInput = {
    AND?: Prisma.SteamSyncStateWhereInput | Prisma.SteamSyncStateWhereInput[];
    OR?: Prisma.SteamSyncStateWhereInput[];
    NOT?: Prisma.SteamSyncStateWhereInput | Prisma.SteamSyncStateWhereInput[];
    id?: Prisma.IntFilter<"SteamSyncState"> | number;
    steamId?: Prisma.StringFilter<"SteamSyncState"> | string;
    lastAttemptAt?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    lastSuccessAt?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
    leaseToken?: Prisma.StringNullableFilter<"SteamSyncState"> | string | null;
    leaseUntil?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    lastErrorCode?: Prisma.StringNullableFilter<"SteamSyncState"> | string | null;
    failureCount?: Prisma.IntFilter<"SteamSyncState"> | number;
    libraryVisible?: Prisma.BoolFilter<"SteamSyncState"> | boolean;
    gameCount?: Prisma.IntFilter<"SteamSyncState"> | number;
    createdAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
};
export type SteamSyncStateOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    lastAttemptAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastSuccessAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    nextSyncAt?: Prisma.SortOrder;
    leaseToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    leaseUntil?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastErrorCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    libraryVisible?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamSyncStateWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    steamId?: string;
    AND?: Prisma.SteamSyncStateWhereInput | Prisma.SteamSyncStateWhereInput[];
    OR?: Prisma.SteamSyncStateWhereInput[];
    NOT?: Prisma.SteamSyncStateWhereInput | Prisma.SteamSyncStateWhereInput[];
    lastAttemptAt?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    lastSuccessAt?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
    leaseToken?: Prisma.StringNullableFilter<"SteamSyncState"> | string | null;
    leaseUntil?: Prisma.DateTimeNullableFilter<"SteamSyncState"> | Date | string | null;
    lastErrorCode?: Prisma.StringNullableFilter<"SteamSyncState"> | string | null;
    failureCount?: Prisma.IntFilter<"SteamSyncState"> | number;
    libraryVisible?: Prisma.BoolFilter<"SteamSyncState"> | boolean;
    gameCount?: Prisma.IntFilter<"SteamSyncState"> | number;
    createdAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SteamSyncState"> | Date | string;
}, "id" | "steamId">;
export type SteamSyncStateOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    lastAttemptAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastSuccessAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    nextSyncAt?: Prisma.SortOrder;
    leaseToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    leaseUntil?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastErrorCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    libraryVisible?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SteamSyncStateCountOrderByAggregateInput;
    _avg?: Prisma.SteamSyncStateAvgOrderByAggregateInput;
    _max?: Prisma.SteamSyncStateMaxOrderByAggregateInput;
    _min?: Prisma.SteamSyncStateMinOrderByAggregateInput;
    _sum?: Prisma.SteamSyncStateSumOrderByAggregateInput;
};
export type SteamSyncStateScalarWhereWithAggregatesInput = {
    AND?: Prisma.SteamSyncStateScalarWhereWithAggregatesInput | Prisma.SteamSyncStateScalarWhereWithAggregatesInput[];
    OR?: Prisma.SteamSyncStateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SteamSyncStateScalarWhereWithAggregatesInput | Prisma.SteamSyncStateScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SteamSyncState"> | number;
    steamId?: Prisma.StringWithAggregatesFilter<"SteamSyncState"> | string;
    lastAttemptAt?: Prisma.DateTimeNullableWithAggregatesFilter<"SteamSyncState"> | Date | string | null;
    lastSuccessAt?: Prisma.DateTimeNullableWithAggregatesFilter<"SteamSyncState"> | Date | string | null;
    nextSyncAt?: Prisma.DateTimeWithAggregatesFilter<"SteamSyncState"> | Date | string;
    leaseToken?: Prisma.StringNullableWithAggregatesFilter<"SteamSyncState"> | string | null;
    leaseUntil?: Prisma.DateTimeNullableWithAggregatesFilter<"SteamSyncState"> | Date | string | null;
    lastErrorCode?: Prisma.StringNullableWithAggregatesFilter<"SteamSyncState"> | string | null;
    failureCount?: Prisma.IntWithAggregatesFilter<"SteamSyncState"> | number;
    libraryVisible?: Prisma.BoolWithAggregatesFilter<"SteamSyncState"> | boolean;
    gameCount?: Prisma.IntWithAggregatesFilter<"SteamSyncState"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SteamSyncState"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SteamSyncState"> | Date | string;
};
export type SteamSyncStateCreateInput = {
    steamId: string;
    lastAttemptAt?: Date | string | null;
    lastSuccessAt?: Date | string | null;
    nextSyncAt?: Date | string;
    leaseToken?: string | null;
    leaseUntil?: Date | string | null;
    lastErrorCode?: string | null;
    failureCount?: number;
    libraryVisible?: boolean;
    gameCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamSyncStateUncheckedCreateInput = {
    id?: number;
    steamId: string;
    lastAttemptAt?: Date | string | null;
    lastSuccessAt?: Date | string | null;
    nextSyncAt?: Date | string;
    leaseToken?: string | null;
    leaseUntil?: Date | string | null;
    lastErrorCode?: string | null;
    failureCount?: number;
    libraryVisible?: boolean;
    gameCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamSyncStateUpdateInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastSuccessAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaseToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaseUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastErrorCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureCount?: Prisma.IntFieldUpdateOperationsInput | number;
    libraryVisible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    gameCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamSyncStateUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastSuccessAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaseToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaseUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastErrorCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureCount?: Prisma.IntFieldUpdateOperationsInput | number;
    libraryVisible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    gameCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamSyncStateCreateManyInput = {
    id?: number;
    steamId: string;
    lastAttemptAt?: Date | string | null;
    lastSuccessAt?: Date | string | null;
    nextSyncAt?: Date | string;
    leaseToken?: string | null;
    leaseUntil?: Date | string | null;
    lastErrorCode?: string | null;
    failureCount?: number;
    libraryVisible?: boolean;
    gameCount?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamSyncStateUpdateManyMutationInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastSuccessAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaseToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaseUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastErrorCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureCount?: Prisma.IntFieldUpdateOperationsInput | number;
    libraryVisible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    gameCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamSyncStateUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastAttemptAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastSuccessAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    nextSyncAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaseToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaseUntil?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lastErrorCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    failureCount?: Prisma.IntFieldUpdateOperationsInput | number;
    libraryVisible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    gameCount?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamSyncStateCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    lastAttemptAt?: Prisma.SortOrder;
    lastSuccessAt?: Prisma.SortOrder;
    nextSyncAt?: Prisma.SortOrder;
    leaseToken?: Prisma.SortOrder;
    leaseUntil?: Prisma.SortOrder;
    lastErrorCode?: Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    libraryVisible?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamSyncStateAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
};
export type SteamSyncStateMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    lastAttemptAt?: Prisma.SortOrder;
    lastSuccessAt?: Prisma.SortOrder;
    nextSyncAt?: Prisma.SortOrder;
    leaseToken?: Prisma.SortOrder;
    leaseUntil?: Prisma.SortOrder;
    lastErrorCode?: Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    libraryVisible?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamSyncStateMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    lastAttemptAt?: Prisma.SortOrder;
    lastSuccessAt?: Prisma.SortOrder;
    nextSyncAt?: Prisma.SortOrder;
    leaseToken?: Prisma.SortOrder;
    leaseUntil?: Prisma.SortOrder;
    lastErrorCode?: Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    libraryVisible?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamSyncStateSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    failureCount?: Prisma.SortOrder;
    gameCount?: Prisma.SortOrder;
};
export type SteamSyncStateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    lastAttemptAt?: boolean;
    lastSuccessAt?: boolean;
    nextSyncAt?: boolean;
    leaseToken?: boolean;
    leaseUntil?: boolean;
    lastErrorCode?: boolean;
    failureCount?: boolean;
    libraryVisible?: boolean;
    gameCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamSyncState"]>;
export type SteamSyncStateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    lastAttemptAt?: boolean;
    lastSuccessAt?: boolean;
    nextSyncAt?: boolean;
    leaseToken?: boolean;
    leaseUntil?: boolean;
    lastErrorCode?: boolean;
    failureCount?: boolean;
    libraryVisible?: boolean;
    gameCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamSyncState"]>;
export type SteamSyncStateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    lastAttemptAt?: boolean;
    lastSuccessAt?: boolean;
    nextSyncAt?: boolean;
    leaseToken?: boolean;
    leaseUntil?: boolean;
    lastErrorCode?: boolean;
    failureCount?: boolean;
    libraryVisible?: boolean;
    gameCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamSyncState"]>;
export type SteamSyncStateSelectScalar = {
    id?: boolean;
    steamId?: boolean;
    lastAttemptAt?: boolean;
    lastSuccessAt?: boolean;
    nextSyncAt?: boolean;
    leaseToken?: boolean;
    leaseUntil?: boolean;
    lastErrorCode?: boolean;
    failureCount?: boolean;
    libraryVisible?: boolean;
    gameCount?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SteamSyncStateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "steamId" | "lastAttemptAt" | "lastSuccessAt" | "nextSyncAt" | "leaseToken" | "leaseUntil" | "lastErrorCode" | "failureCount" | "libraryVisible" | "gameCount" | "createdAt" | "updatedAt", ExtArgs["result"]["steamSyncState"]>;
export type $SteamSyncStatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SteamSyncState";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        steamId: string;
        lastAttemptAt: Date | null;
        lastSuccessAt: Date | null;
        nextSyncAt: Date;
        leaseToken: string | null;
        leaseUntil: Date | null;
        lastErrorCode: string | null;
        failureCount: number;
        libraryVisible: boolean;
        gameCount: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["steamSyncState"]>;
    composites: {};
};
export type SteamSyncStateGetPayload<S extends boolean | null | undefined | SteamSyncStateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload, S>;
export type SteamSyncStateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SteamSyncStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SteamSyncStateCountAggregateInputType | true;
};
export interface SteamSyncStateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SteamSyncState'];
        meta: {
            name: 'SteamSyncState';
        };
    };
    /**
     * Find zero or one SteamSyncState that matches the filter.
     * @param {SteamSyncStateFindUniqueArgs} args - Arguments to find a SteamSyncState
     * @example
     * // Get one SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SteamSyncStateFindUniqueArgs>(args: Prisma.SelectSubset<T, SteamSyncStateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SteamSyncState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SteamSyncStateFindUniqueOrThrowArgs} args - Arguments to find a SteamSyncState
     * @example
     * // Get one SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SteamSyncStateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SteamSyncStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SteamSyncState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateFindFirstArgs} args - Arguments to find a SteamSyncState
     * @example
     * // Get one SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SteamSyncStateFindFirstArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateFindFirstArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SteamSyncState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateFindFirstOrThrowArgs} args - Arguments to find a SteamSyncState
     * @example
     * // Get one SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SteamSyncStateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SteamSyncStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SteamSyncStates
     * const steamSyncStates = await prisma.steamSyncState.findMany()
     *
     * // Get first 10 SteamSyncStates
     * const steamSyncStates = await prisma.steamSyncState.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const steamSyncStateWithIdOnly = await prisma.steamSyncState.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SteamSyncStateFindManyArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SteamSyncState.
     * @param {SteamSyncStateCreateArgs} args - Arguments to create a SteamSyncState.
     * @example
     * // Create one SteamSyncState
     * const SteamSyncState = await prisma.steamSyncState.create({
     *   data: {
     *     // ... data to create a SteamSyncState
     *   }
     * })
     *
     */
    create<T extends SteamSyncStateCreateArgs>(args: Prisma.SelectSubset<T, SteamSyncStateCreateArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SteamSyncStates.
     * @param {SteamSyncStateCreateManyArgs} args - Arguments to create many SteamSyncStates.
     * @example
     * // Create many SteamSyncStates
     * const steamSyncState = await prisma.steamSyncState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SteamSyncStateCreateManyArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many SteamSyncStates and returns the data saved in the database.
     * @param {SteamSyncStateCreateManyAndReturnArgs} args - Arguments to create many SteamSyncStates.
     * @example
     * // Create many SteamSyncStates
     * const steamSyncState = await prisma.steamSyncState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many SteamSyncStates and only return the `id`
     * const steamSyncStateWithIdOnly = await prisma.steamSyncState.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SteamSyncStateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a SteamSyncState.
     * @param {SteamSyncStateDeleteArgs} args - Arguments to delete one SteamSyncState.
     * @example
     * // Delete one SteamSyncState
     * const SteamSyncState = await prisma.steamSyncState.delete({
     *   where: {
     *     // ... filter to delete one SteamSyncState
     *   }
     * })
     *
     */
    delete<T extends SteamSyncStateDeleteArgs>(args: Prisma.SelectSubset<T, SteamSyncStateDeleteArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SteamSyncState.
     * @param {SteamSyncStateUpdateArgs} args - Arguments to update one SteamSyncState.
     * @example
     * // Update one SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SteamSyncStateUpdateArgs>(args: Prisma.SelectSubset<T, SteamSyncStateUpdateArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SteamSyncStates.
     * @param {SteamSyncStateDeleteManyArgs} args - Arguments to filter SteamSyncStates to delete.
     * @example
     * // Delete a few SteamSyncStates
     * const { count } = await prisma.steamSyncState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SteamSyncStateDeleteManyArgs>(args?: Prisma.SelectSubset<T, SteamSyncStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SteamSyncStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SteamSyncStates
     * const steamSyncState = await prisma.steamSyncState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SteamSyncStateUpdateManyArgs>(args: Prisma.SelectSubset<T, SteamSyncStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SteamSyncStates and returns the data updated in the database.
     * @param {SteamSyncStateUpdateManyAndReturnArgs} args - Arguments to update many SteamSyncStates.
     * @example
     * // Update many SteamSyncStates
     * const steamSyncState = await prisma.steamSyncState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more SteamSyncStates and only return the `id`
     * const steamSyncStateWithIdOnly = await prisma.steamSyncState.updateManyAndReturn({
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
    updateManyAndReturn<T extends SteamSyncStateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SteamSyncStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one SteamSyncState.
     * @param {SteamSyncStateUpsertArgs} args - Arguments to update or create a SteamSyncState.
     * @example
     * // Update or create a SteamSyncState
     * const steamSyncState = await prisma.steamSyncState.upsert({
     *   create: {
     *     // ... data to create a SteamSyncState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SteamSyncState we want to update
     *   }
     * })
     */
    upsert<T extends SteamSyncStateUpsertArgs>(args: Prisma.SelectSubset<T, SteamSyncStateUpsertArgs<ExtArgs>>): Prisma.Prisma__SteamSyncStateClient<runtime.Types.Result.GetResult<Prisma.$SteamSyncStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SteamSyncStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateCountArgs} args - Arguments to filter SteamSyncStates to count.
     * @example
     * // Count the number of SteamSyncStates
     * const count = await prisma.steamSyncState.count({
     *   where: {
     *     // ... the filter for the SteamSyncStates we want to count
     *   }
     * })
    **/
    count<T extends SteamSyncStateCountArgs>(args?: Prisma.Subset<T, SteamSyncStateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SteamSyncStateCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SteamSyncState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SteamSyncStateAggregateArgs>(args: Prisma.Subset<T, SteamSyncStateAggregateArgs>): Prisma.PrismaPromise<GetSteamSyncStateAggregateType<T>>;
    /**
     * Group by SteamSyncState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamSyncStateGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SteamSyncStateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SteamSyncStateGroupByArgs['orderBy'];
    } : {
        orderBy?: SteamSyncStateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SteamSyncStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSteamSyncStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SteamSyncState model
     */
    readonly fields: SteamSyncStateFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SteamSyncState.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SteamSyncStateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the SteamSyncState model
 */
export interface SteamSyncStateFieldRefs {
    readonly id: Prisma.FieldRef<"SteamSyncState", 'Int'>;
    readonly steamId: Prisma.FieldRef<"SteamSyncState", 'String'>;
    readonly lastAttemptAt: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
    readonly lastSuccessAt: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
    readonly nextSyncAt: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
    readonly leaseToken: Prisma.FieldRef<"SteamSyncState", 'String'>;
    readonly leaseUntil: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
    readonly lastErrorCode: Prisma.FieldRef<"SteamSyncState", 'String'>;
    readonly failureCount: Prisma.FieldRef<"SteamSyncState", 'Int'>;
    readonly libraryVisible: Prisma.FieldRef<"SteamSyncState", 'Boolean'>;
    readonly gameCount: Prisma.FieldRef<"SteamSyncState", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SteamSyncState", 'DateTime'>;
}
/**
 * SteamSyncState findUnique
 */
export type SteamSyncStateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter, which SteamSyncState to fetch.
     */
    where: Prisma.SteamSyncStateWhereUniqueInput;
};
/**
 * SteamSyncState findUniqueOrThrow
 */
export type SteamSyncStateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter, which SteamSyncState to fetch.
     */
    where: Prisma.SteamSyncStateWhereUniqueInput;
};
/**
 * SteamSyncState findFirst
 */
export type SteamSyncStateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter, which SteamSyncState to fetch.
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamSyncStates to fetch.
     */
    orderBy?: Prisma.SteamSyncStateOrderByWithRelationInput | Prisma.SteamSyncStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SteamSyncStates.
     */
    cursor?: Prisma.SteamSyncStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamSyncStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamSyncStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamSyncStates.
     */
    distinct?: Prisma.SteamSyncStateScalarFieldEnum | Prisma.SteamSyncStateScalarFieldEnum[];
};
/**
 * SteamSyncState findFirstOrThrow
 */
export type SteamSyncStateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter, which SteamSyncState to fetch.
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamSyncStates to fetch.
     */
    orderBy?: Prisma.SteamSyncStateOrderByWithRelationInput | Prisma.SteamSyncStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SteamSyncStates.
     */
    cursor?: Prisma.SteamSyncStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamSyncStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamSyncStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamSyncStates.
     */
    distinct?: Prisma.SteamSyncStateScalarFieldEnum | Prisma.SteamSyncStateScalarFieldEnum[];
};
/**
 * SteamSyncState findMany
 */
export type SteamSyncStateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter, which SteamSyncStates to fetch.
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamSyncStates to fetch.
     */
    orderBy?: Prisma.SteamSyncStateOrderByWithRelationInput | Prisma.SteamSyncStateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SteamSyncStates.
     */
    cursor?: Prisma.SteamSyncStateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamSyncStates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamSyncStates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamSyncStates.
     */
    distinct?: Prisma.SteamSyncStateScalarFieldEnum | Prisma.SteamSyncStateScalarFieldEnum[];
};
/**
 * SteamSyncState create
 */
export type SteamSyncStateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * The data needed to create a SteamSyncState.
     */
    data: Prisma.XOR<Prisma.SteamSyncStateCreateInput, Prisma.SteamSyncStateUncheckedCreateInput>;
};
/**
 * SteamSyncState createMany
 */
export type SteamSyncStateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SteamSyncStates.
     */
    data: Prisma.SteamSyncStateCreateManyInput | Prisma.SteamSyncStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SteamSyncState createManyAndReturn
 */
export type SteamSyncStateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * The data used to create many SteamSyncStates.
     */
    data: Prisma.SteamSyncStateCreateManyInput | Prisma.SteamSyncStateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SteamSyncState update
 */
export type SteamSyncStateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * The data needed to update a SteamSyncState.
     */
    data: Prisma.XOR<Prisma.SteamSyncStateUpdateInput, Prisma.SteamSyncStateUncheckedUpdateInput>;
    /**
     * Choose, which SteamSyncState to update.
     */
    where: Prisma.SteamSyncStateWhereUniqueInput;
};
/**
 * SteamSyncState updateMany
 */
export type SteamSyncStateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SteamSyncStates.
     */
    data: Prisma.XOR<Prisma.SteamSyncStateUpdateManyMutationInput, Prisma.SteamSyncStateUncheckedUpdateManyInput>;
    /**
     * Filter which SteamSyncStates to update
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * Limit how many SteamSyncStates to update.
     */
    limit?: number;
};
/**
 * SteamSyncState updateManyAndReturn
 */
export type SteamSyncStateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * The data used to update SteamSyncStates.
     */
    data: Prisma.XOR<Prisma.SteamSyncStateUpdateManyMutationInput, Prisma.SteamSyncStateUncheckedUpdateManyInput>;
    /**
     * Filter which SteamSyncStates to update
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * Limit how many SteamSyncStates to update.
     */
    limit?: number;
};
/**
 * SteamSyncState upsert
 */
export type SteamSyncStateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * The filter to search for the SteamSyncState to update in case it exists.
     */
    where: Prisma.SteamSyncStateWhereUniqueInput;
    /**
     * In case the SteamSyncState found by the `where` argument doesn't exist, create a new SteamSyncState with this data.
     */
    create: Prisma.XOR<Prisma.SteamSyncStateCreateInput, Prisma.SteamSyncStateUncheckedCreateInput>;
    /**
     * In case the SteamSyncState was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SteamSyncStateUpdateInput, Prisma.SteamSyncStateUncheckedUpdateInput>;
};
/**
 * SteamSyncState delete
 */
export type SteamSyncStateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
    /**
     * Filter which SteamSyncState to delete.
     */
    where: Prisma.SteamSyncStateWhereUniqueInput;
};
/**
 * SteamSyncState deleteMany
 */
export type SteamSyncStateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SteamSyncStates to delete
     */
    where?: Prisma.SteamSyncStateWhereInput;
    /**
     * Limit how many SteamSyncStates to delete.
     */
    limit?: number;
};
/**
 * SteamSyncState without action
 */
export type SteamSyncStateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamSyncState
     */
    select?: Prisma.SteamSyncStateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamSyncState
     */
    omit?: Prisma.SteamSyncStateOmit<ExtArgs> | null;
};
//# sourceMappingURL=SteamSyncState.d.ts.map