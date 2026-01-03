import { createFileRoute } from "@tanstack/react-router";
import AuthCardWrapper from "./-components/auth-wrapper";
import SignInForm from "./-components/sign-in-form";

export const Route = createFileRoute("/auth/sign-in")({
	component: RouteComponent,
});

function RouteComponent() {
	return <SignInForm />;
}
