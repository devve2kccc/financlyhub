import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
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

const SignUpFormSchema = z
	.object({
		name: z.string().min(1, "Name is required"),
		email: z.email("Must provide a valid email!"),
		password: z.string().min(6, "Password must be at least 6 characters"),
		confirmPassword: z
			.string()
			.min(6, "Password must be at least 6 characters"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});

type FormSchema = z.infer<typeof SignUpFormSchema>;

const SignUpForm = () => {
	const navigate = useNavigate();
	const form = useForm<FormSchema>({
		resolver: zodResolver(SignUpFormSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	});

	const onSubmit = async ({ name, email, password }: FormSchema) => {
		console.log({ name, email, password });

		await authClient.signUp.email(
			{
				name,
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
			backButtonHref="/auth/sign-in"
			backButtonLabel="Already have an account?"
			header="Sign Up"
		>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
					<div className="space-y-5">
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Name</FormLabel>
									<FormControl>
										<Input placeholder="Josh Smith" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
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
										<Input type="password" placeholder="******" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="confirmPassword"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirm Password</FormLabel>
									<FormControl>
										<Input type="password" placeholder="******" {...field} />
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
						Sign Up
					</Button>
				</form>
			</Form>
		</AuthCardWrapper>
	);
};

export default SignUpForm;
