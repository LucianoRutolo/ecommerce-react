import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Label } from "@/shared/ui/Label";
import React, { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useToast } from "@/shared/hooks/useToast";
import { ToastContainer } from "@/shared/ui/Toast";

export const LoginForm = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [progress, setProgress] = useState(0);
  const { handleLogin, loading } = useLogin();
  const { toasts, showToast, removeToast } = useToast();

  const handleInputChange = ({
    target,
  }: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProgress(0);

    let current = 0;

    const interval = setInterval(() => {
      current += Math.random() * 8;

      if (current >= 90) current = 90;

      setProgress(current);
    }, 120);

    try {
      await handleLogin(formData.username, formData.password);

      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        setProgress(0);
      }, 400);

      showToast("Ingreso exitoso", "success");
    } catch (err) {
      clearInterval(interval);
      setProgress(0);
      showToast("Credenciales inválidas", "error");
    }
  };

  return (
    <form
      className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-gray-100 space-y-6"
      onSubmit={handleSubmit}
    >
      <div className="space-y-2 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Ingresar</h2>

        <p className="text-sm text-gray-500">Iniciá sesión para continuar</p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700" htmlFor="username">
          Usuario
        </Label>

        <Input
          name="username"
          id="username"
          value={formData.username}
          type="text"
          placeholder="Ingresá tu usuario"
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700" htmlFor="password">
          Contraseña
        </Label>

        <Input
          name="password"
          id="password"
          value={formData.password}
          type="password"
          placeholder="Ingresá tu contraseña"
          onChange={handleInputChange}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full bg-blue-600 text-white hover:bg-blue-700"
        loading={loading}
        progress={progress}
      >
        Ingresar
      </Button>

      <p className="text-center text-sm text-gray-500">
        ¿No tenés una cuenta?{" "}
        <a href="#" className="font-medium text-blue-600 hover:underline">
          Registrate
        </a>
      </p>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </form>
  );
};
