"use client";

import { useForm } from "react-hook-form";
import { registerSchema, RegisterSchema } from "@/lib/schemas/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleAppError } from "@/lib/utils/handleAppError";
import AuthWrapper from "../components/AuthWrapper";
import { ROUTES } from "@/config/routesConfig";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/services/authService";
import { userService } from "@/lib/services/userService";
import { createAvatar } from "@/lib/utils/avatar";

const RegisterPage = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterSchema) => {
    try {
      const userCredential = await authService.register(
        data.email,
        data.password,
      );
      const uid = userCredential.user.uid;

      await userService.createUser({
        uid,
        name: data.name,
        email: data.email,
        avatarUrl: createAvatar(),
      });
      toast.success("User registered successfully!");

      router.push(ROUTES.CHATS);
    } catch (error) {
      handleAppError(error);
    }
  };

  return (
    <AuthWrapper
      isSubmitting={isSubmitting}
      onSubmit={onSubmit}
      handleSubmit={handleSubmit}
      authFormType="register"
    >
      <div>
        <label className="label">
          <span className="text-base label-text">Name</span>
        </label>
        <input
          type="text"
          placeholder="Name"
          className="w-full input input-bordered"
          {...register("name")}
        />
        {errors.name && (
          <span className="text-red-500">{errors.name.message}</span>
        )}
      </div>

      <div>
        <label className="label">
          <span className="text-base label-text">Email</span>
        </label>
        <input
          type="email"
          placeholder="Email"
          className="w-full input input-bordered"
          {...register("email")}
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
      </div>

      <div>
        <label className="label">
          <span className="text-base label-text">Password</span>
        </label>
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full input input-bordered"
          {...register("password")}
        />
        {errors.password && (
          <span className="text-red-500">{errors.password.message}</span>
        )}
      </div>

      <div>
        <label className="label">
          <span className="text-base label-text">Confirm Password</span>
        </label>
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full input input-bordered"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <span className="text-red-500">{errors.confirmPassword.message}</span>
        )}
      </div>
    </AuthWrapper>
  );
};

export default RegisterPage;
