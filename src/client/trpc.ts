import {createTRPCClient, httpBatchLink, routerType} from '@trpc/client';
import {createTRPCContext} from '@trpc/tanstack-react-query';
import superjson from 'superjson';
import {type AppRouter} from '../server/appRouterType';

export {useMutation, useQuery} from '@tanstack/react-query';
export {TRPCClientError} from '@trpc/client';

const appRouterType = routerType<AppRouter>();

export const {TRPCProvider, useTRPC} = createTRPCContext({router: appRouterType});

export const client = createTRPCClient({
	router: appRouterType,
	links: [
		httpBatchLink({
			url: '/api',
			transformer: superjson,
		}),
	],
});
