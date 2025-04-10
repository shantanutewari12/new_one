import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NoAccess() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-primary mb-4">403</h1>
                <h2 className="text-2xl font-semibold mb-4">Access Denied</h2>
                <p className="text-muted-foreground mb-8 max-w-md">
                    You don&apos;t have permission to access this page. Please contact your administrator if you believe
                    this is a mistake.
                </p>
                <Button variant="outline" asChild>
                    <Link href="/">
                        <ArrowLeft /> Go to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}
