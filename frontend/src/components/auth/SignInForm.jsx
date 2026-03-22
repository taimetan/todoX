import { useAuthStore } from "@/stores/useAuthStore";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";

const SignInForm = () => {
  const navigate = useNavigate();
  const { signIn, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ username, password }) => {
    const result = await signIn(username, password);

    if (result.success) {
      toast.success("Đăng nhập thành công!");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm bg-white rounded-2xl px-10 py-5 shadow-2xl">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mb-4 text-center text-2xl/9 font-bold tracking-tight text-primary">
          Đăng nhập
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm/6 font-medium text-gray-500">
            Tên đăng nhập
          </label>
          <div className="mt-2">
            <input
              type="text"
              placeholder="username"
              {...register("username", {
                required: "Vui lòng nhập tên đăng nhập.",
              })}
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-500 outline-1 -outline-offset-1 outline-gray-500 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            />
            {errors.username && (
              <p className="mt-1 text-xs text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm/6 font-medium text-gray-500">
            Mật khẩu
          </label>
          <div className="mt-2">
            <input
              type="password"
              placeholder="password"
              {...register("password", {
                required: "Vui lòng nhập mật khẩu.",
                minLength: {
                  value: 6,
                  message: "Mật khẩu phải có ít nhất 6 ký tự.",
                },
              })}
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-500 outline-1 -outline-offset-1 outline-gray-500 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full justify-center rounded-md bg-primary px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </div>
      </form>

      <p className="mt-5 text-center text-sm/6 text-gray-400">
        Bạn chưa có tài khoản?{" "}
        <Link
          to="/signup"
          className="font-semibold text-indigo-400 hover:text-indigo-300"
        >
          Đăng ký ngay
        </Link>
      </p>
    </div>
  );
};

export default SignInForm;
