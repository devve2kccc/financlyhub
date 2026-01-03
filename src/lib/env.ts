import { z } from "zod";
import { config } from "dotenv";
import { expand } from "dotenv-expand";
8;
expand(config());

const EnvSchema = z.object({
	BETTER_AUTH_SECRET: z.string(),
	BETTER_AUTH_URL: z.string(),
	DATABASE_URL: z.string(),
});

const env = EnvSchema.parse(process.env);

export default env;
