import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Card } from "@heroui/react"; // ضفت Card عشان نلم الشكل
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { Mail, Lock, LogIn } from "lucide-react"; // أيقونات شكلها حلو

export default function Login() {
  const { setIsLoggedIn } = useContext(AuthContext);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const schema = zod.object({
    login: zod.string().email('Email is not valid'),
    password: zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'Password must contain at least one special character'),
  });

  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: {
      login: "esraa1476@gmail.com",
      password: "Es@123456",
    },
    resolver: zodResolver(schema)
  });

  function handelLogin(values) {
    setErrorMsg(null);
    setIsLoading(true);
    axios.post('https://route-posts.routemisr.com/users/signin', values)
      .then((res) => {
        if (res.data.success) {
          setIsLoggedIn(res.data.data.token);
          localStorage.setItem('token', res.data.data.token);
          navigate('/');
        }
      })
      .catch((err) => {
        setErrorMsg(err.response?.data?.message || "Something went wrong");
        setTimeout(() => { setErrorMsg(null) }, 2000);
      })
      .finally(() => { setIsLoading(false) });
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      {/* استخدمت Card عشان الكود يبقى جوه "بوكس" شيك */}
      <Card className="w-full max-w-[450px] p-8 shadow-2xl border-none rounded-[2.5rem] bg-white">
        
        <div className="text-center mb-8">
          <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <LogIn className="text-primary" size={32} />
          </div>
          <h2 className="font-black text-3xl text-gray-800 tracking-tight">Log into Trendora</h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">Login and continue your social journey</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-bold text-center animate-appearance-in">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(handelLogin)} className="space-y-5">
          <Input 
            label="Email Address" 
            type="text" 
            variant="flat"
            radius="xl"
            startContent={<Mail className="text-slate-400" size={18} />}
            {...register('login')}
            isInvalid={Boolean(errors.login?.message)}
            errorMessage={errors.login?.message}
            classNames={{
              label: "font-bold text-slate-600",
              inputWrapper: "h-14 bg-slate-50 border-2 border-transparent focus-within:border-primary/20 transition-all"
            }}
          />

          <Input 
            label="Password" 
            type="password" 
            variant="flat"
            radius="xl"
            startContent={<Lock className="text-slate-400" size={18} />}
            {...register('password')}
            isInvalid={Boolean(errors.password?.message)}
            errorMessage={errors.password?.message}
            classNames={{
              label: "font-bold text-slate-600",
              inputWrapper: "h-14 bg-slate-50 border-2 border-transparent focus-within:border-primary/20 transition-all"
            }}
          />

          <Button 
            isLoading={isLoading} 
            type="submit" 
            color="primary" 
            size="lg"
            radius="xl"
            className="w-full h-14 font-black text-lg shadow-lg shadow-primary/30"
          >
            {isLoading ? 'Processing...' : 'Login'}
          </Button>

          <div className="pt-4 text-center">
            <p className="text-slate-500 text-sm font-medium">
              New to Trendora? {" "}
              <Link to={'/register'} className="text-primary font-bold hover:underline underline-offset-4">
                Create Account
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}