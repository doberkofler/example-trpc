import {type JSX} from 'react';
import {ErrorDisplay} from './ErrorDisplay';
import {useQuery, useTRPC} from './trpc';

export const InvalidParameter = (): JSX.Element | null => {
	const trpc = useTRPC();
	const {error, data} = useQuery(trpc.invalidParameter.queryOptions(''));

	if (error) {
		return <ErrorDisplay error={error} />;
	}

	return data === undefined ? null : (
		<div className="block">
			<pre>{JSON.stringify(data, null, ' ')}</pre>
		</div>
	);
};
