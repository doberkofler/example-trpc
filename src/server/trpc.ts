import {initTRPC} from '@trpc/server';
import {type CreateExpressContextOptions} from '@trpc/server/adapters/express';
import superjson from 'superjson';
import {type Database} from './database.ts';

type Context = {
	req: CreateExpressContextOptions['req'];
	res: CreateExpressContextOptions['res'];
	database: Database;
};

export const createContext = ({req, res}: CreateExpressContextOptions, database: Database): Context => ({req, res, database});

const {router, procedure} = initTRPC.context<Context>().create({transformer: superjson});

export {procedure as publicProcedure, router};
