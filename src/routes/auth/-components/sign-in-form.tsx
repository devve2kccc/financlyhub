import { zodResolver } from "@hookform/resolvers/zod";
import { redirect, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import AuthCardWrapper from "./auth-wrapper";

const SignInFormSchema = z.object({
	email: z.email("Must provide a valid email!"),
	password: z.string(),
});

type FormShema = z.infer<typeof SignInFormSchema>;

const SignInForm = () => {
	const navigate = useNavigate();

	const form = useForm<FormShema>({
		resolver: zodResolver(SignInFormSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const onSubmit = async ({ email, password }: FormShema) => {
		await authClient.signIn.email(
			{
				email,
				password,
			},
			{
				onSuccess: () => {
					navigate({ to: "/dashboard/overview" });
				},
				onError: (ctx) => {
					form.setError("root", { message: ctx.error.message });
				},
			},
		);
	};

	return (
		<AuthCardWrapper
			backButtonHref="/auth/sign-up"
			backButtonLabel="Don't have an account?"
			header="Sign In"
		>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					<div className="space-y-5">
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Email</FormLabel>
									<FormControl>
										<Input placeholder="josh@financlyhub.com" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="password"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Password</FormLabel>
									<FormControl>
										<Input placeholder="******" type="password" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>

						{form.formState.errors.root && (
							<p className="text-red-600">
								{form.formState.errors.root.message}
							</p>
						)}
					</div>
					<Button type="submit" className="w-full">
						Sign In
					</Button>
				</form>
			</Form>
		</AuthCardWrapper>
	);
};

export default SignInForm;
