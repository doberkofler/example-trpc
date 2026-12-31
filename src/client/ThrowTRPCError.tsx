import {type JSX} from 'react';
import {ErrorDisplay} from './ErrorDisplay';
import {useQuery, useTRPC} from './trpc';

export const ThrowTRPCError = (): JSX.Element | null => {
	const trpc = useTRPC();
	const {error} = useQuery(trpc.throwTRPCError.queryOptions());

	return error ? <ErrorDisplay error={error} /> : null;
};
