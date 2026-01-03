import { cors } from "@elysiajs/cors";
import { treaty } from "@elysiajs/eden";
import { createFileRoute } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { Elysia } from "elysia";
import { user } from "@/api/user";
import { betterAuth } from "../../api/auth";

const app = new Elysia({
	prefix: "/api",
})
	.use(
		cors({
			origin: "http://localhost:3000",
			methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
			credentials: true,
			allowedHeaders: ["Content-Type", "Authorization"],
		}),
	)
	.use(betterAuth)
	.use(user)
	.get("/", "Hello Elysia!");

const handle = ({ request }: { request: Request }) => app.fetch(request);

export const Route = createFileRoute("/_api/api/$")({
	server: {
		handlers: {
			GET: handle,
			POST: handle,
			PUT: handle,
			PATCH: handle,
			DELETE: handle,
		},
	},
});

export const getTreaty = createIsomorphicFn()
	.server(() => treaty(app).api)
	.client(() => treaty<typeof app>("localhost:3000").api);
