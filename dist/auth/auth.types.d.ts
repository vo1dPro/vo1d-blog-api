export interface AuthenticatedAdmin {
    id: number;
    email: string;
}
export interface SessionAuthentication {
    admin: AuthenticatedAdmin;
    tokenHash: string;
}
//# sourceMappingURL=auth.types.d.ts.map