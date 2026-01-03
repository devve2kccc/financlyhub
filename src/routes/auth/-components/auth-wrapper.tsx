import { Link, type LinkProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

interface AuthWrapperProps {
	backButtonHref: LinkProps["to"];
	backButtonLabel: string;
	header: string;
	description?: string;
	children: React.ReactNode;
}

const AuthCardWrapper = ({
	backButtonHref,
	backButtonLabel,
	children,
	header,
	description,
}: AuthWrapperProps) => {
	return (
		<Card className="max-w-[400px] w-full m-5">
			<CardHeader>
				<CardTitle className="text-center text-2xl">{header}</CardTitle>
				{description && <CardDescription>{description}</CardDescription>}
			</CardHeader>
			<CardContent>{children}</CardContent>
			<CardFooter className="mx-auto">
				<Button variant="link" asChild>
					<Link to={backButtonHref}>{backButtonLabel}</Link>
				</Button>
			</CardFooter>
		</Card>
	);
};

export default AuthCardWrapper;
