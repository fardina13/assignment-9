
"use client";

import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import {
    Button,
    Description,
    FieldError,
    Input,
    Label,
    Separator,
    TextField,
} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
    const router = useRouter();

    const onSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries());

        const { data, error } = await authClient.signUp.email({
            email: user.email,
            password: user.password,
            name: user.name,
            image: user.image,
        });

        if (data) {
            router.push("/");
        }

        if (error) {
            alert("Error");
        }
    };

    const handleGoogleRegister = async () => {
        await authClient.signIn.social({
            provider: "google",
        });
    };

    return (
        <div
            className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/assets/car21.jpg')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/55" />

            {/* Content */}
            <div className="relative z-10 flex min-h-screen items-center px-5 py-28 sm:px-8 lg:px-20">

                <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 md:flex-row md:justify-between md:gap-10">

                    {/* Left Content */}
                    <div className="w-full text-center md:flex-1 md:text-left">

                        <p className="mb-2 text-xs font-semibold tracking-[3px] text-[#C41E3A] sm:text-sm">
                            GET STARTED
                        </p>

                        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                            Create Your Account
                        </h1>

                        <p className="mt-3 mx-auto max-w-md text-sm leading-relaxed text-white/65 sm:text-base md:mx-0">
                            Register now and start your premium driving experience.
                        </p>

                    </div>

                    {/* Right Form */}
                    <div className="w-full max-w-md rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md sm:p-7">

                        <form onSubmit={onSubmit} className="space-y-5">

                            {/* Name */}
                            <TextField isRequired>
                                <Label className="text-white">
                                    Name
                                </Label>

                                <Input
                                    name="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50"
                                />

                                <FieldError />
                            </TextField>

                            {/* Email */}
                            <TextField isRequired>
                                <Label className="text-white">
                                    Email
                                </Label>

                                <Input
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50"
                                />

                                <FieldError />
                            </TextField>

                            {/* Password */}
                            <TextField
                                isRequired
                                minLength={8}
                                validate={(value) => {
                                    if (value.length < 8) {
                                        return "Password must be at least 8 characters";
                                    }
                                    if (!/[A-Z]/.test(value)) {
                                        return "Password must contain at least one uppercase letter";
                                    }
                                    if (!/[0-9]/.test(value)) {
                                        return "Password must contain at least one number";
                                    }
                                    return null;
                                }}
                            >
                                <Label className="text-white">
                                    Password
                                </Label>

                                <Input
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50"
                                />

                                <Description>
                                    Must be at least 8 characters with 1 uppercase and 1 number
                                </Description>

                                <FieldError />
                            </TextField>

                            {/* Image URL */}
                            <TextField type="url">
                                <Label className="text-white">
                                    Image URL
                                </Label>

                                <Input
                                    name="image"
                                    type="url"
                                    placeholder="Image URL"
                                    className="w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50"
                                />

                                <FieldError />
                            </TextField>

                            {/* Terms */}
                            <label className="flex items-start gap-2 text-xs leading-relaxed text-white/60">
                                <input
                                    type="checkbox"
                                    className="mt-0.5 shrink-0 accent-[#C41E3A]"
                                />

                                <span>
                                    I agree to the Terms & Conditions and Privacy Policy.
                                </span>
                            </label>

                            {/* Register Button */}
                            <Button
                                type="submit"
                                className="w-full rounded-lg bg-[#C41E3A] py-2.5 text-sm font-semibold text-white transition hover:bg-[#a91831]"
                            >
                                REGISTER
                            </Button>

                        </form>

                        {/* Google Register */}
                        <div className="mt-4 space-y-3 text-center">

                            <Separator>
                                <div className="whitespace-nowrap text-white/70">
                                    Or
                                </div>
                            </Separator>

                            <Button
                                onClick={handleGoogleRegister}
                                variant="light"
                                className="w-full text-white"
                            >
                                <FcGoogle />
                                Sign up with Google
                            </Button>

                        </div>

                        {/* Login Link */}
                        <p className="mt-5 text-center text-sm text-white/70">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="font-semibold text-white underline underline-offset-4 hover:text-[#C41E3A]"
                            >
                                Login
                            </Link>
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default RegisterPage;
