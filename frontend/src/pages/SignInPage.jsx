import SignInForm from "@/components/auth/SignInForm";
import React from "react";

const SignInPage = () => {
  return (
    <div className="min-h-screen w-full bg-white relative flex flex-col items-center justify-center">
      {/* Dual Gradient Overlay Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
        radial-gradient(circle 500px at 20% 80%, rgba(139,92,246,0.3), transparent),
        radial-gradient(circle 500px at 80% 20%, rgba(59,130,246,0.3), transparent)
      `,
          backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
        }}
      />
      {/* Your Content/Components */}
      <div className="container relative z-10 mx-auto">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="space-y-2 text-center">
            <h1 className="text-4xl font-bold text-transparent bg-primary bg-clip-text">
              TodoX
            </h1>
            <p className="text-muted-foreground mt-5">
              Không có việc gì khó, chỉ sợ mình không làm 💪
            </p>
          </div>
          <SignInForm />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
