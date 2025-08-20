"use client";

import loginImage from "@/app/public/login.jpg";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../_components/Button/Button";
import Input from "../_components/Input/Input";
import styles from "./page.module.scss";
import { loginUser } from "../_hooks/useLogin";

const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^09\d{9}$/, "Phone number must be 11 digits and start with 09")
    .length(11, "Phone number must be exactly 11 digits"),
});

type PhoneFormData = z.infer<typeof phoneSchema>;

export default function Auth() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    setError: setFormError,
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: "",
    },
  });

  const phoneValue = watch("phone");

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      router.push("/dashboard");
    }
  }, [router]);

  function onSubmit(data: PhoneFormData) {
    startTransition(async () => {
      try {
        await loginUser(router, (errorMessage: string) => {
          setFormError("phone", {
            type: "manual",
            message: errorMessage,
          });
        });
      } catch (error) {
        setFormError("phone", {
          type: "manual",
          message: "There`s an Error with login, please try again ",
        });
      }
    });
  }

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    setValue("phone", value, { shouldValidate: false });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // Allow: backspace, delete, tab, escape, enter, arrows
    if (
      e.key === "Backspace" ||
      e.key === "Delete" ||
      e.key === "Tab" ||
      e.key === "Escape" ||
      e.key === "Enter" ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight"
    ) {
      return;
    }

    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <div className={styles.loginImage}>
          <Image
            src={loginImage}
            alt="Login illustration"
            fill
            className={styles.ImageItself}
            priority
          />
        </div>
        <hr className={styles.divider} />
        <div className={styles.content}>
          <h1 className={styles.title}> Login to Panel </h1>
          <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
            <Input
              type="tel"
              placeholder=" Phone Number (09xxxxxxxxx)"
              value={phoneValue}
              onKeyDown={handleKeyDown}
              error={errors.phone?.message}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={11}
              dir="ltr"
              style={{ textAlign: "left" }}
              disabled={isPending}
              {...register("phone")}
            />
            <Button
              type="submit"
              disabled={isPending || phoneValue.length === 0}
            >
              {isPending ? "Signing In" : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
