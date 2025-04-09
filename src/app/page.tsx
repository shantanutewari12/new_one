"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center h-screen gap-2">
            <h1>Hello world i have configured the things</h1>
            <Button onClick={() => toast.info("Info toast")}>Info toast</Button>
            <Button onClick={() => toast.success("Success toast")}>Success toast</Button>
            <Button onClick={() => toast.error("Error toast")}>Error toast</Button>
            <Button onClick={() => toast.warning("Warning toast")}>Warning toast</Button>
            <Button
                onClick={() => {
                    const id = toast.loading("Loading toast");

                    setTimeout(() => {
                        toast.success("Success toast", { id });
                    }, 3000);
                }}
            >
                Loading toast
            </Button>
        </div>
    );
}
