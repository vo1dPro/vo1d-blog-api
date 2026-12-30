import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model SteamGame
 *
 */
export type SteamGameModel = runtime.Types.Result.DefaultSelection<Prisma.$SteamGamePayload>;
export type AggregateSteamGame = {
    _count: SteamGameCountAggregateOutputType | null;
    _avg: SteamGameAvgAggregateOutputType | null;
    _sum: SteamGameSumAggregateOutputType | null;
    _min: SteamGameMinAggregateOutputType | null;
    _max: SteamGameMaxAggregateOutputType | null;
};
export type SteamGameAvgAggregateOutputType = {
    id: number | null;
    appId: number | null;
    playtimeMinutes: number | null;
    playtimeTwoWeeksMinutes: number | null;
};
export type SteamGameSumAggregateOutputType = {
    id: number | null;
    appId: number | null;
    playtimeMinutes: number | null;
    playtimeTwoWeeksMinutes: number | null;
};
export type SteamGameMinAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    appId: number | null;
    name: string | null;
    playtimeMinutes: number | null;
    playtimeTwoWeeksMinutes: number | null;
    lastPlayedAt: Date | null;
    isOwned: boolean | null;
    syncedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SteamGameMaxAggregateOutputType = {
    id: number | null;
    steamId: string | null;
    appId: number | null;
    name: string | null;
    playtimeMinutes: number | null;
    playtimeTwoWeeksMinutes: number | null;
    lastPlayedAt: Date | null;
    isOwned: boolean | null;
    syncedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SteamGameCountAggregateOutputType = {
    id: number;
    steamId: number;
    appId: number;
    name: number;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes: number;
    lastPlayedAt: number;
    isOwned: number;
    syncedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SteamGameAvgAggregateInputType = {
    id?: true;
    appId?: true;
    playtimeMinutes?: true;
    playtimeTwoWeeksMinutes?: true;
};
export type SteamGameSumAggregateInputType = {
    id?: true;
    appId?: true;
    playtimeMinutes?: true;
    playtimeTwoWeeksMinutes?: true;
};
export type SteamGameMinAggregateInputType = {
    id?: true;
    steamId?: true;
    appId?: true;
    name?: true;
    playtimeMinutes?: true;
    playtimeTwoWeeksMinutes?: true;
    lastPlayedAt?: true;
    isOwned?: true;
    syncedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SteamGameMaxAggregateInputType = {
    id?: true;
    steamId?: true;
    appId?: true;
    name?: true;
    playtimeMinutes?: true;
    playtimeTwoWeeksMinutes?: true;
    lastPlayedAt?: true;
    isOwned?: true;
    syncedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SteamGameCountAggregateInputType = {
    id?: true;
    steamId?: true;
    appId?: true;
    name?: true;
    playtimeMinutes?: true;
    playtimeTwoWeeksMinutes?: true;
    lastPlayedAt?: true;
    isOwned?: true;
    syncedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SteamGameAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SteamGame to aggregate.
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamGames to fetch.
     */
    orderBy?: Prisma.SteamGameOrderByWithRelationInput | Prisma.SteamGameOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SteamGameWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamGames from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamGames.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned SteamGames
    **/
    _count?: true | SteamGameCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: SteamGameAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: SteamGameSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SteamGameMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SteamGameMaxAggregateInputType;
};
export type GetSteamGameAggregateType<T extends SteamGameAggregateArgs> = {
    [P in keyof T & keyof AggregateSteamGame]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSteamGame[P]> : Prisma.GetScalarType<T[P], AggregateSteamGame[P]>;
};
export type SteamGameGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SteamGameWhereInput;
    orderBy?: Prisma.SteamGameOrderByWithAggregationInput | Prisma.SteamGameOrderByWithAggregationInput[];
    by: Prisma.SteamGameScalarFieldEnum[] | Prisma.SteamGameScalarFieldEnum;
    having?: Prisma.SteamGameScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SteamGameCountAggregateInputType | true;
    _avg?: SteamGameAvgAggregateInputType;
    _sum?: SteamGameSumAggregateInputType;
    _min?: SteamGameMinAggregateInputType;
    _max?: SteamGameMaxAggregateInputType;
};
export type SteamGameGroupByOutputType = {
    id: number;
    steamId: string;
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes: number | null;
    lastPlayedAt: Date | null;
    isOwned: boolean;
    syncedAt: Date;
    createdAt: Date;
    updatedAt: Date;
    _count: SteamGameCountAggregateOutputType | null;
    _avg: SteamGameAvgAggregateOutputType | null;
    _sum: SteamGameSumAggregateOutputType | null;
    _min: SteamGameMinAggregateOutputType | null;
    _max: SteamGameMaxAggregateOutputType | null;
};
export type GetSteamGameGroupByPayload<T extends SteamGameGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SteamGameGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SteamGameGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SteamGameGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SteamGameGroupByOutputType[P]>;
}>>;
export type SteamGameWhereInput = {
    AND?: Prisma.SteamGameWhereInput | Prisma.SteamGameWhereInput[];
    OR?: Prisma.SteamGameWhereInput[];
    NOT?: Prisma.SteamGameWhereInput | Prisma.SteamGameWhereInput[];
    id?: Prisma.IntFilter<"SteamGame"> | number;
    steamId?: Prisma.StringFilter<"SteamGame"> | string;
    appId?: Prisma.IntFilter<"SteamGame"> | number;
    name?: Prisma.StringFilter<"SteamGame"> | string;
    playtimeMinutes?: Prisma.IntFilter<"SteamGame"> | number;
    playtimeTwoWeeksMinutes?: Prisma.IntNullableFilter<"SteamGame"> | number | null;
    lastPlayedAt?: Prisma.DateTimeNullableFilter<"SteamGame"> | Date | string | null;
    isOwned?: Prisma.BoolFilter<"SteamGame"> | boolean;
    syncedAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
};
export type SteamGameOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastPlayedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isOwned?: Prisma.SortOrder;
    syncedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamGameWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    steamId_appId?: Prisma.SteamGameSteamIdAppIdCompoundUniqueInput;
    AND?: Prisma.SteamGameWhereInput | Prisma.SteamGameWhereInput[];
    OR?: Prisma.SteamGameWhereInput[];
    NOT?: Prisma.SteamGameWhereInput | Prisma.SteamGameWhereInput[];
    steamId?: Prisma.StringFilter<"SteamGame"> | string;
    appId?: Prisma.IntFilter<"SteamGame"> | number;
    name?: Prisma.StringFilter<"SteamGame"> | string;
    playtimeMinutes?: Prisma.IntFilter<"SteamGame"> | number;
    playtimeTwoWeeksMinutes?: Prisma.IntNullableFilter<"SteamGame"> | number | null;
    lastPlayedAt?: Prisma.DateTimeNullableFilter<"SteamGame"> | Date | string | null;
    isOwned?: Prisma.BoolFilter<"SteamGame"> | boolean;
    syncedAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SteamGame"> | Date | string;
}, "id" | "steamId_appId">;
export type SteamGameOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    lastPlayedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isOwned?: Prisma.SortOrder;
    syncedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SteamGameCountOrderByAggregateInput;
    _avg?: Prisma.SteamGameAvgOrderByAggregateInput;
    _max?: Prisma.SteamGameMaxOrderByAggregateInput;
    _min?: Prisma.SteamGameMinOrderByAggregateInput;
    _sum?: Prisma.SteamGameSumOrderByAggregateInput;
};
export type SteamGameScalarWhereWithAggregatesInput = {
    AND?: Prisma.SteamGameScalarWhereWithAggregatesInput | Prisma.SteamGameScalarWhereWithAggregatesInput[];
    OR?: Prisma.SteamGameScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SteamGameScalarWhereWithAggregatesInput | Prisma.SteamGameScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SteamGame"> | number;
    steamId?: Prisma.StringWithAggregatesFilter<"SteamGame"> | string;
    appId?: Prisma.IntWithAggregatesFilter<"SteamGame"> | number;
    name?: Prisma.StringWithAggregatesFilter<"SteamGame"> | string;
    playtimeMinutes?: Prisma.IntWithAggregatesFilter<"SteamGame"> | number;
    playtimeTwoWeeksMinutes?: Prisma.IntNullableWithAggregatesFilter<"SteamGame"> | number | null;
    lastPlayedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"SteamGame"> | Date | string | null;
    isOwned?: Prisma.BoolWithAggregatesFilter<"SteamGame"> | boolean;
    syncedAt?: Prisma.DateTimeWithAggregatesFilter<"SteamGame"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SteamGame"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SteamGame"> | Date | string;
};
export type SteamGameCreateInput = {
    steamId: string;
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes?: number | null;
    lastPlayedAt?: Date | string | null;
    isOwned?: boolean;
    syncedAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamGameUncheckedCreateInput = {
    id?: number;
    steamId: string;
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes?: number | null;
    lastPlayedAt?: Date | string | null;
    isOwned?: boolean;
    syncedAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamGameUpdateInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    appId?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    playtimeMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    playtimeTwoWeeksMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lastPlayedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isOwned?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    syncedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamGameUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    appId?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    playtimeMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    playtimeTwoWeeksMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lastPlayedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isOwned?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    syncedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamGameCreateManyInput = {
    id?: number;
    steamId: string;
    appId: number;
    name: string;
    playtimeMinutes: number;
    playtimeTwoWeeksMinutes?: number | null;
    lastPlayedAt?: Date | string | null;
    isOwned?: boolean;
    syncedAt: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SteamGameUpdateManyMutationInput = {
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    appId?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    playtimeMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    playtimeTwoWeeksMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lastPlayedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isOwned?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    syncedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamGameUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    steamId?: Prisma.StringFieldUpdateOperationsInput | string;
    appId?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    playtimeMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    playtimeTwoWeeksMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lastPlayedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isOwned?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    syncedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SteamGameSteamIdAppIdCompoundUniqueInput = {
    steamId: string;
    appId: number;
};
export type SteamGameCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrder;
    lastPlayedAt?: Prisma.SortOrder;
    isOwned?: Prisma.SortOrder;
    syncedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamGameAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrder;
};
export type SteamGameMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrder;
    lastPlayedAt?: Prisma.SortOrder;
    isOwned?: Prisma.SortOrder;
    syncedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamGameMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    steamId?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrder;
    lastPlayedAt?: Prisma.SortOrder;
    isOwned?: Prisma.SortOrder;
    syncedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SteamGameSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    appId?: Prisma.SortOrder;
    playtimeMinutes?: Prisma.SortOrder;
    playtimeTwoWeeksMinutes?: Prisma.SortOrder;
};
export type SteamGameSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    appId?: boolean;
    name?: boolean;
    playtimeMinutes?: boolean;
    playtimeTwoWeeksMinutes?: boolean;
    lastPlayedAt?: boolean;
    isOwned?: boolean;
    syncedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamGame"]>;
export type SteamGameSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    appId?: boolean;
    name?: boolean;
    playtimeMinutes?: boolean;
    playtimeTwoWeeksMinutes?: boolean;
    lastPlayedAt?: boolean;
    isOwned?: boolean;
    syncedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamGame"]>;
export type SteamGameSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    steamId?: boolean;
    appId?: boolean;
    name?: boolean;
    playtimeMinutes?: boolean;
    playtimeTwoWeeksMinutes?: boolean;
    lastPlayedAt?: boolean;
    isOwned?: boolean;
    syncedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["steamGame"]>;
export type SteamGameSelectScalar = {
    id?: boolean;
    steamId?: boolean;
    appId?: boolean;
    name?: boolean;
    playtimeMinutes?: boolean;
    playtimeTwoWeeksMinutes?: boolean;
    lastPlayedAt?: boolean;
    isOwned?: boolean;
    syncedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SteamGameOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "steamId" | "appId" | "name" | "playtimeMinutes" | "playtimeTwoWeeksMinutes" | "lastPlayedAt" | "isOwned" | "syncedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["steamGame"]>;
export type $SteamGamePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SteamGame";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        steamId: string;
        appId: number;
        name: string;
        playtimeMinutes: number;
        playtimeTwoWeeksMinutes: number | null;
        lastPlayedAt: Date | null;
        isOwned: boolean;
        syncedAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["steamGame"]>;
    composites: {};
};
export type SteamGameGetPayload<S extends boolean | null | undefined | SteamGameDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SteamGamePayload, S>;
export type SteamGameCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SteamGameFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SteamGameCountAggregateInputType | true;
};
export interface SteamGameDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SteamGame'];
        meta: {
            name: 'SteamGame';
        };
    };
    /**
     * Find zero or one SteamGame that matches the filter.
     * @param {SteamGameFindUniqueArgs} args - Arguments to find a SteamGame
     * @example
     * // Get one SteamGame
     * const steamGame = await prisma.steamGame.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SteamGameFindUniqueArgs>(args: Prisma.SelectSubset<T, SteamGameFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one SteamGame that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SteamGameFindUniqueOrThrowArgs} args - Arguments to find a SteamGame
     * @example
     * // Get one SteamGame
     * const steamGame = await prisma.steamGame.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SteamGameFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SteamGameFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SteamGame that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameFindFirstArgs} args - Arguments to find a SteamGame
     * @example
     * // Get one SteamGame
     * const steamGame = await prisma.steamGame.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SteamGameFindFirstArgs>(args?: Prisma.SelectSubset<T, SteamGameFindFirstArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first SteamGame that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameFindFirstOrThrowArgs} args - Arguments to find a SteamGame
     * @example
     * // Get one SteamGame
     * const steamGame = await prisma.steamGame.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SteamGameFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SteamGameFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more SteamGames that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SteamGames
     * const steamGames = await prisma.steamGame.findMany()
     *
     * // Get first 10 SteamGames
     * const steamGames = await prisma.steamGame.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const steamGameWithIdOnly = await prisma.steamGame.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SteamGameFindManyArgs>(args?: Prisma.SelectSubset<T, SteamGameFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a SteamGame.
     * @param {SteamGameCreateArgs} args - Arguments to create a SteamGame.
     * @example
     * // Create one SteamGame
     * const SteamGame = await prisma.steamGame.create({
     *   data: {
     *     // ... data to create a SteamGame
     *   }
     * })
     *
     */
    create<T extends SteamGameCreateArgs>(args: Prisma.SelectSubset<T, SteamGameCreateArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many SteamGames.
     * @param {SteamGameCreateManyArgs} args - Arguments to create many SteamGames.
     * @example
     * // Create many SteamGames
     * const steamGame = await prisma.steamGame.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SteamGameCreateManyArgs>(args?: Prisma.SelectSubset<T, SteamGameCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many SteamGames and returns the data saved in the database.
     * @param {SteamGameCreateManyAndReturnArgs} args - Arguments to create many SteamGames.
     * @example
     * // Create many SteamGames
     * const steamGame = await prisma.steamGame.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many SteamGames and only return the `id`
     * const steamGameWithIdOnly = await prisma.steamGame.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SteamGameCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SteamGameCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a SteamGame.
     * @param {SteamGameDeleteArgs} args - Arguments to delete one SteamGame.
     * @example
     * // Delete one SteamGame
     * const SteamGame = await prisma.steamGame.delete({
     *   where: {
     *     // ... filter to delete one SteamGame
     *   }
     * })
     *
     */
    delete<T extends SteamGameDeleteArgs>(args: Prisma.SelectSubset<T, SteamGameDeleteArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one SteamGame.
     * @param {SteamGameUpdateArgs} args - Arguments to update one SteamGame.
     * @example
     * // Update one SteamGame
     * const steamGame = await prisma.steamGame.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SteamGameUpdateArgs>(args: Prisma.SelectSubset<T, SteamGameUpdateArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more SteamGames.
     * @param {SteamGameDeleteManyArgs} args - Arguments to filter SteamGames to delete.
     * @example
     * // Delete a few SteamGames
     * const { count } = await prisma.steamGame.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SteamGameDeleteManyArgs>(args?: Prisma.SelectSubset<T, SteamGameDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SteamGames.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SteamGames
     * const steamGame = await prisma.steamGame.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SteamGameUpdateManyArgs>(args: Prisma.SelectSubset<T, SteamGameUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more SteamGames and returns the data updated in the database.
     * @param {SteamGameUpdateManyAndReturnArgs} args - Arguments to update many SteamGames.
     * @example
     * // Update many SteamGames
     * const steamGame = await prisma.steamGame.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more SteamGames and only return the `id`
     * const steamGameWithIdOnly = await prisma.steamGame.updateManyAndReturn({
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
    updateManyAndReturn<T extends SteamGameUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SteamGameUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one SteamGame.
     * @param {SteamGameUpsertArgs} args - Arguments to update or create a SteamGame.
     * @example
     * // Update or create a SteamGame
     * const steamGame = await prisma.steamGame.upsert({
     *   create: {
     *     // ... data to create a SteamGame
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SteamGame we want to update
     *   }
     * })
     */
    upsert<T extends SteamGameUpsertArgs>(args: Prisma.SelectSubset<T, SteamGameUpsertArgs<ExtArgs>>): Prisma.Prisma__SteamGameClient<runtime.Types.Result.GetResult<Prisma.$SteamGamePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of SteamGames.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameCountArgs} args - Arguments to filter SteamGames to count.
     * @example
     * // Count the number of SteamGames
     * const count = await prisma.steamGame.count({
     *   where: {
     *     // ... the filter for the SteamGames we want to count
     *   }
     * })
    **/
    count<T extends SteamGameCountArgs>(args?: Prisma.Subset<T, SteamGameCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SteamGameCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a SteamGame.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SteamGameAggregateArgs>(args: Prisma.Subset<T, SteamGameAggregateArgs>): Prisma.PrismaPromise<GetSteamGameAggregateType<T>>;
    /**
     * Group by SteamGame.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SteamGameGroupByArgs} args - Group by arguments.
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
    groupBy<T extends SteamGameGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SteamGameGroupByArgs['orderBy'];
    } : {
        orderBy?: SteamGameGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SteamGameGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSteamGameGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the SteamGame model
     */
    readonly fields: SteamGameFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for SteamGame.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SteamGameClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the SteamGame model
 */
export interface SteamGameFieldRefs {
    readonly id: Prisma.FieldRef<"SteamGame", 'Int'>;
    readonly steamId: Prisma.FieldRef<"SteamGame", 'String'>;
    readonly appId: Prisma.FieldRef<"SteamGame", 'Int'>;
    readonly name: Prisma.FieldRef<"SteamGame", 'String'>;
    readonly playtimeMinutes: Prisma.FieldRef<"SteamGame", 'Int'>;
    readonly playtimeTwoWeeksMinutes: Prisma.FieldRef<"SteamGame", 'Int'>;
    readonly lastPlayedAt: Prisma.FieldRef<"SteamGame", 'DateTime'>;
    readonly isOwned: Prisma.FieldRef<"SteamGame", 'Boolean'>;
    readonly syncedAt: Prisma.FieldRef<"SteamGame", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"SteamGame", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SteamGame", 'DateTime'>;
}
/**
 * SteamGame findUnique
 */
export type SteamGameFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter, which SteamGame to fetch.
     */
    where: Prisma.SteamGameWhereUniqueInput;
};
/**
 * SteamGame findUniqueOrThrow
 */
export type SteamGameFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter, which SteamGame to fetch.
     */
    where: Prisma.SteamGameWhereUniqueInput;
};
/**
 * SteamGame findFirst
 */
export type SteamGameFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter, which SteamGame to fetch.
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamGames to fetch.
     */
    orderBy?: Prisma.SteamGameOrderByWithRelationInput | Prisma.SteamGameOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SteamGames.
     */
    cursor?: Prisma.SteamGameWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamGames from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamGames.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamGames.
     */
    distinct?: Prisma.SteamGameScalarFieldEnum | Prisma.SteamGameScalarFieldEnum[];
};
/**
 * SteamGame findFirstOrThrow
 */
export type SteamGameFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter, which SteamGame to fetch.
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamGames to fetch.
     */
    orderBy?: Prisma.SteamGameOrderByWithRelationInput | Prisma.SteamGameOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for SteamGames.
     */
    cursor?: Prisma.SteamGameWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamGames from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamGames.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamGames.
     */
    distinct?: Prisma.SteamGameScalarFieldEnum | Prisma.SteamGameScalarFieldEnum[];
};
/**
 * SteamGame findMany
 */
export type SteamGameFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter, which SteamGames to fetch.
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of SteamGames to fetch.
     */
    orderBy?: Prisma.SteamGameOrderByWithRelationInput | Prisma.SteamGameOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing SteamGames.
     */
    cursor?: Prisma.SteamGameWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` SteamGames from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` SteamGames.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of SteamGames.
     */
    distinct?: Prisma.SteamGameScalarFieldEnum | Prisma.SteamGameScalarFieldEnum[];
};
/**
 * SteamGame create
 */
export type SteamGameCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * The data needed to create a SteamGame.
     */
    data: Prisma.XOR<Prisma.SteamGameCreateInput, Prisma.SteamGameUncheckedCreateInput>;
};
/**
 * SteamGame createMany
 */
export type SteamGameCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many SteamGames.
     */
    data: Prisma.SteamGameCreateManyInput | Prisma.SteamGameCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SteamGame createManyAndReturn
 */
export type SteamGameCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * The data used to create many SteamGames.
     */
    data: Prisma.SteamGameCreateManyInput | Prisma.SteamGameCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * SteamGame update
 */
export type SteamGameUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * The data needed to update a SteamGame.
     */
    data: Prisma.XOR<Prisma.SteamGameUpdateInput, Prisma.SteamGameUncheckedUpdateInput>;
    /**
     * Choose, which SteamGame to update.
     */
    where: Prisma.SteamGameWhereUniqueInput;
};
/**
 * SteamGame updateMany
 */
export type SteamGameUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update SteamGames.
     */
    data: Prisma.XOR<Prisma.SteamGameUpdateManyMutationInput, Prisma.SteamGameUncheckedUpdateManyInput>;
    /**
     * Filter which SteamGames to update
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * Limit how many SteamGames to update.
     */
    limit?: number;
};
/**
 * SteamGame updateManyAndReturn
 */
export type SteamGameUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * The data used to update SteamGames.
     */
    data: Prisma.XOR<Prisma.SteamGameUpdateManyMutationInput, Prisma.SteamGameUncheckedUpdateManyInput>;
    /**
     * Filter which SteamGames to update
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * Limit how many SteamGames to update.
     */
    limit?: number;
};
/**
 * SteamGame upsert
 */
export type SteamGameUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * The filter to search for the SteamGame to update in case it exists.
     */
    where: Prisma.SteamGameWhereUniqueInput;
    /**
     * In case the SteamGame found by the `where` argument doesn't exist, create a new SteamGame with this data.
     */
    create: Prisma.XOR<Prisma.SteamGameCreateInput, Prisma.SteamGameUncheckedCreateInput>;
    /**
     * In case the SteamGame was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SteamGameUpdateInput, Prisma.SteamGameUncheckedUpdateInput>;
};
/**
 * SteamGame delete
 */
export type SteamGameDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
    /**
     * Filter which SteamGame to delete.
     */
    where: Prisma.SteamGameWhereUniqueInput;
};
/**
 * SteamGame deleteMany
 */
export type SteamGameDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which SteamGames to delete
     */
    where?: Prisma.SteamGameWhereInput;
    /**
     * Limit how many SteamGames to delete.
     */
    limit?: number;
};
/**
 * SteamGame without action
 */
export type SteamGameDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SteamGame
     */
    select?: Prisma.SteamGameSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the SteamGame
     */
    omit?: Prisma.SteamGameOmit<ExtArgs> | null;
};
//# sourceMappingURL=SteamGame.d.ts.map