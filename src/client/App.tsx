import {type JSX, StrictMode} from 'react';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Test} from './Test';
import {TRPCProvider, client} from './trpc';

const makeQueryClient = (): QueryClient => new QueryClient();

let browserQueryClient: QueryClient | undefined;

const getQueryClient = (): QueryClient => {
	if (typeof window === 'undefined') {
		return makeQueryClient();
	}
	browserQueryClient ??= makeQueryClient();
	return browserQueryClient;
};

export const App = (): JSX.Element => {
	const queryClient = getQueryClient();

	return (
		<StrictMode>
			<QueryClientProvider client={queryClient}>
				<TRPCProvider trpcClient={client} queryClient={queryClient}>
					<Test />
				</TRPCProvider>
			</QueryClientProvider>
		</StrictMode>
	);
};
