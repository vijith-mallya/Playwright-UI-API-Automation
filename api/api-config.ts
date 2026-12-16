import { request, APIRequestContext } from '@playwright/test';

export async function createAPIContext(): Promise<APIRequestContext> {

    const apiContext = await request.newContext({
        baseURL: 'https://automationexercise.com',
        extraHTTPHeaders: {
            'Accept': 'application/json'
        }
    });

    return apiContext;
}