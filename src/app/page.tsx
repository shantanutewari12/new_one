import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/server/actions";

export default async function Home() {
    const user = await getCurrentUser();
    if (!user) return null;

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-2">
            <h1>Hello world i have configured the things</h1>
            <Button>Info toast</Button>
            <Button>Success toast</Button>
            <pre className="text-xs bg-black p-4 text-gray-300 rounded-md">{JSON.stringify(user, null, 2)}</pre>
        </div>
    );
}
