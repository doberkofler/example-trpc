import {createExpressMiddleware} from '@trpc/server/adapters/express';
import {type Handler} from 'express';
import {type Database} from './database.ts';
import {addUser, getUsers, invalidParameter, throwError, throwTRPCError} from './route.ts';
import {createContext, router} from './trpc.ts';

const appRouter = router({
	getUsers,
	addUser,
	invalidParameter,
	throwError,
	throwTRPCError,
});

export type AppRouter = typeof appRouter;

export const trpcExpressMiddleware = (database: Database): Handler =>
	createExpressMiddleware({
		router: appRouter,
		createContext: (opts) => createContext(opts, database),
	});
