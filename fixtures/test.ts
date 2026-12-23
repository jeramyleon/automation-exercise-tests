import { test as base, expect } from '@playwright/test';

export const test = base.extend({
    context: async({ context }, use) => {
        const adDomains = [
            'googlesyndication.com',
            'doubleclick.net',
            'googleadservices.com'
        ];

        await context.route(
            url => adDomains.some(
                domain =>
                    url.hostname == domain ||
                    url.hostname.endsWith(`.${domain}`)
            ),
            route => route.abort()
        );

        await use(context);
    }
});

export { expect }
