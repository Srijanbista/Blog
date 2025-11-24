"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

type AuthMode = "login" | "register";

type AuthFormProps = {
  mode?: AuthMode;
};

const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
});

const registerSchema = loginSchema.shape({
  name: Yup.string().min(2, "Too short").required("Name is required"),
});

export const AuthForm = ({ mode = "login" }: AuthFormProps) => {
  const { login, register, loading } = useAuth();

  const isRegister = mode === "register";

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: "",
      }}
      validationSchema={isRegister ? registerSchema : loginSchema}
      onSubmit={async (values, helpers) => {
        const success = isRegister ? await register(values) : await login(values);
        if (success) {
          helpers.resetForm();
        }
      }}
    >
      {({ values, handleChange, touched, errors }) => (
        <Form className="space-y-4">
          {isRegister && (
            <Input
              name="name"
              label="Full name"
              placeholder="Jane Doe"
              value={values.name}
              onChange={handleChange}
              error={touched.name ? errors.name : undefined}
            />
          )}
          <Input
            name="email"
            type="email"
            label="Email"
            placeholder="jane@example.com"
            value={values.email}
            onChange={handleChange}
            error={touched.email ? errors.email : undefined}
          />
          <Input
            name="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            value={values.password}
            onChange={handleChange}
            error={touched.password ? errors.password : undefined}
          />
          <Button type="submit" className="w-full" loading={loading}>
            {isRegister ? "Create account" : "Sign in"}
          </Button>
          <p className="text-center text-sm text-slate-600 dark:text-white/70">
            {isRegister ? "Already have an account? " : "New here? "}
            <Link
              className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-300"
              href={isRegister ? "/auth/login" : "/auth/register"}
            >
              {isRegister ? "Login" : "Register"}
            </Link>
          </p>
        </Form>
      )}
    </Formik>
  );
};

