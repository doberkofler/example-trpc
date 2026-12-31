import {type JSX} from 'react';
import {ErrorLine} from './ErrorLine';
import {TRPCClientError} from './trpc';

type ErrorDetails = {
	type: string;
	message: string;
	stack: string;
};

const describeError = (error: unknown): ErrorDetails => {
	if (error instanceof TRPCClientError) {
		const {message, stack} = error;
		return {type: 'TRPCClientError', message, stack: stack ?? ''};
	}
	if (error instanceof Error) {
		const {message, stack} = error;
		return {type: 'Error', message, stack: stack ?? ''};
	}
	if (typeof error === 'string') {
		return {type: 'string', message: error, stack: ''};
	}
	if (error === undefined || typeof error === 'symbol' || typeof error === 'function') {
		return {type: typeof error, message: String(error), stack: ''};
	}
	try {
		return {type: 'object', message: JSON.stringify(error), stack: ''};
	} catch {
		return {type: 'object', message: 'Unable to stringify error', stack: ''};
	}
};

type ErrorDisplayProps = {
	error: unknown;
};

export const ErrorDisplay = ({error}: ErrorDisplayProps): JSX.Element => {
	const details = describeError(error);
	return (
		<div className="block">
			<ErrorLine name="Type" value={details.type} />
			<ErrorLine name="Message" value={details.message} />
			<ErrorLine name="Stack" value={details.stack} />
		</div>
	);
};
