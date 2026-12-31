import {type JSX} from 'react';
import {InvalidParameter} from './InvalidParameter';
import {ThrowError} from './ThrowError';
import {ThrowTRPCError} from './ThrowTRPCError';

type SimulatedErrorProps = {
	error: string;
};

export const SimulatedError = ({error}: SimulatedErrorProps): JSX.Element | null => {
	switch (error) {
		case 'invalidParameter': {
			return <InvalidParameter />;
		}
		case 'throwError': {
			return <ThrowError />;
		}
		case 'throwTRPCError': {
			return <ThrowTRPCError />;
		}
		default: {
			return null;
		}
	}
};
