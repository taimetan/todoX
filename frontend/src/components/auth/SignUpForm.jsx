import { useAuthStore } from "@/stores/useAuthStore";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";

const SignUpForm = () => {
  const navigate = useNavigate();
  const { signUp, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ displayName, username, password }) => {
    const result = await signUp(username, password, displayName);

    if (result.success) {
      toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/signin");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm bg-white rounded-2xl px-10 py-5 shadow-2xl">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mb-4 text-center text-2xl/9 font-bold tracking-tight text-primary">
          Đăng ký
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Tên người dùng */}
        <div>
          <label className="block text-sm/6 font-medium text-gray-500">
            Tên người dùng
          </label>
          <div className="mt-2">
            <input
              type="text"
              placeholder="Nguyễn Văn A"
              {...register("displayName", {
                required: "Vui lòng nhập tên người dùng.",
                minLength: {
                  value: 2,
                  message: "Tên người dùng phải có ít nhất 2 ký tự.",
                },
              })}
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-500 outline-1 -outline-offset-1 outline-gray-500 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            />
            {errors.displayName && (
              <p className="mt-1 text-xs text-red-500">
                {errors.displayName.message}
              </p>
            )}
          </div>
        </div>

        {/* Tên đăng nhập */}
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
                minLength: {
                  value: 3,
                  message: "Tên đăng nhập phải có ít nhất 3 ký tự.",
                },
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: "Chỉ được dùng chữ cái, số và dấu gạch dưới.",
                },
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

        {/* Mật khẩu */}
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

        {/* Xác nhận mật khẩu */}
        <div>
          <label className="block text-sm/6 font-medium text-gray-500">
            Xác nhận mật khẩu
          </label>
          <div className="mt-2">
            <input
              type="password"
              placeholder="confirm password"
              {...register("confirmPassword", {
                required: "Vui lòng xác nhận mật khẩu.",
                validate: (value) =>
                  value === watch("password") || "Mật khẩu không khớp.",
              })}
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-gray-500 outline-1 -outline-offset-1 outline-gray-500 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-500">
                {errors.confirmPassword.message}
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
            {isLoading ? "Đang đăng ký..." : "Đăng ký"}
          </button>
        </div>
      </form>

      <p className="mt-5 text-center text-sm/6 text-gray-400">
        Bạn đã có tài khoản?{" "}
        <Link
          to="/signin"
          className="font-semibold text-indigo-400 hover:text-indigo-300"
        >
          Đăng nhập ngay
        </Link>
      </p>
    </div>
  );
};

export default SignUpForm;
