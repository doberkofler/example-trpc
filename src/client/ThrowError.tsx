import {type JSX} from 'react';
import {ErrorDisplay} from './ErrorDisplay';
import {useQuery, useTRPC} from './trpc';

export const ThrowError = (): JSX.Element | null => {
	const trpc = useTRPC();
	const {error} = useQuery(trpc.throwError.queryOptions());

	return error ? <ErrorDisplay error={error} /> : null;
};
