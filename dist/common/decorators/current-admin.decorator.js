import { createParamDecorator } from '@nestjs/common';
export const CurrentAdmin = createParamDecorator((_data, context) => {
    const request = context.switchToHttp().getRequest();
    if (request.admin === undefined) {
        throw new Error('CurrentAdmin used without SessionAuthGuard');
    }
    return request.admin;
});
//# sourceMappingURL=current-admin.decorator.js.map