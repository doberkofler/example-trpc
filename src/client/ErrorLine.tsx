import {type JSX} from 'react';

type ErrorLineProps = {
	name: string;
	value: string;
};

export const ErrorLine = ({name, value}: ErrorLineProps): JSX.Element | null =>
	value.length > 0 ? (
		<div className="error-line">
			<span className="error-name">{name}</span>
			<span className="error-value">{value}</span>
		</div>
	) : null;
