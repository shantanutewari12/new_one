import Logo from "@/components/logo";
import Image from "next/image";

export default function LoginPage() {
    return (
        <div className="relative min-h-screen w-full bg-white">
            <Image src="/images/bg.png" alt="Background Image" fill className="object-cover" priority />

            <div className="absolute overflow-hidden inset-0 w-full h-full bg-blue-500/80">
                <div className="absolute w-[300px] h-[300px] bg-blue-300 rounded-full blur-[100px] top-[30%] left-[15%]"></div>
                <div className="absolute w-[350px] h-[350px] bg-blue-200 rounded-full blur-[150px] top-[50%] left-[60%]"></div>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-screen">
                <Logo className="w-20 h-20" />
                <p>Login</p>
            </div>
        </div>
    );
}
