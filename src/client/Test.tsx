import {type JSX, useRef, useState} from 'react';
import {SimulatedError} from './SimulatedError';
import {useMutation, useQuery, useTRPC} from './trpc';

type ErrorSelection = 'invalidParameter' | 'throwError' | 'throwTRPCError';

const errors: readonly {value: ErrorSelection; title: string}[] = [
	{value: 'invalidParameter', title: 'Invalid parameter'},
	{value: 'throwError', title: 'Throw error'},
	{value: 'throwTRPCError', title: 'Throw tRPC error'},
];

export const Test = (): JSX.Element => {
	const [username, setUsername] = useState('');
	const [selection, setSelection] = useState('');
	const selectRef = useRef<HTMLSelectElement>(null);

	const trpc = useTRPC();
	const {data, error, refetch} = useQuery(trpc.getUsers.queryOptions());
	const {mutate} = useMutation(
		trpc.addUser.mutationOptions({
			onSuccess: async () => {
				await refetch();
			},
		}),
	);

	const handleAddUsers = (): void => {
		if (username.length > 0) {
			mutate(username);
			setUsername('');
		}
	};

	const handleSimulateError = (): void => {
		setSelection(selectRef.current?.value ?? '');
	};

	if (error) {
		return <div>{error.message}</div>;
	}

	return (
		<div>
			<div className="paper">
				<h3>List of users</h3>
				{data?.map((entry) => (
					<div key={entry}>{entry}</div>
				))}
			</div>
			<div className="paper">
				<input
					type="text"
					value={username}
					onChange={(event) => {
						setUsername(event.target.value);
					}}
				/>
				<button type="button" className="with-margin" onClick={handleAddUsers}>
					Add user
				</button>
			</div>
			<div className="paper">
				<select ref={selectRef}>
					{errors.map((entry) => (
						<option key={entry.value} value={entry.value}>
							{entry.title}
						</option>
					))}
				</select>
				<button type="button" className="with-margin" onClick={handleSimulateError}>
					Simulate error
				</button>
				<SimulatedError error={selection} />
			</div>
		</div>
	);
};
