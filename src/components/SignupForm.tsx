import {
  useReducer,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Mail, User } from "lucide-react";
import errorIcon from "../assets/Images/errorIcon.svg";
import clsx from "clsx";

type State = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type Action =
  | { type: "UPDATE_FIELD"; payload: { name: keyof State; value: string } }
  | { type: "RESET" };

const initialState: State = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "UPDATE_FIELD": {
      const { name, value } = action.payload;
      return { ...state, [name]: value };
    }
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const emailOk = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

export default function SignupForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);

  //TODO: change any
  const [showError, setShowError] = useState<any>({
    username: false,
    password: false,
    email: false,
    confirmPassword: false,
  });

  const { username, email, password, confirmPassword } = state;

  const errors = useMemo(() => {
    const e: Partial<Record<keyof State, string>> = {};
    if (!username.trim()) e.username = "نام کاربری را وارد کنید";
    if (!emailOk(email)) e.email = "ایمیل معتبر نیست";
    if (password.length < 6) e.password = "رمز عبور حداقل ۶ کاراکتر";
    if (confirmPassword !== password) e.confirmPassword = "تطابق ندارد";
    return e;
  }, [username, email, password, confirmPassword]);

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch({
      type: "UPDATE_FIELD",
      payload: { name: name as keyof State, value },
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const { confirmPassword, ...mamad } = state;
    console.log("confirmPassword", confirmPassword);
    console.log("mamad", mamad);
    console.log("Signup payload:", mamad);
    dispatch({ type: "RESET" });
  };

  return (
    <div className=" w-full grid place-items-center">
      <Card className="w-full rounded-b-4xl h-full max-w-md bg-[#f5f5f5] border-none shadow-none">
        <CardHeader>
          <CardTitle className="text-sm font-light text-center">
            برای ثبت‌نام کافیه نام کاربری، ایمیل و یک رمز عبور وارد کنید:
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={onSubmit}
            className="sm:space-y-4 space-y-5 w-full flex flex-col items-center"
          >
            <div className="w-10/12 relative">
              <Label htmlFor="username" className="flex items-center"></Label>
              <div className="relative">
                <User className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]" />
                <Input
                  id="username"
                  name="username"
                  placeholder="نام کاربری"
                  value={username}
                  onChange={onChange}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7",
                    {
                      "border-red-600": showError.username && errors.username,
                    }
                  )}
                  autoComplete="username"
                  onBlur={() => {
                    setShowError({
                      ...showError,
                      username: true,
                    });
                  }}
                />
              </div>

              {showError.username && errors.username && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">{errors.username}</p>
                </div>
              )}
            </div>
            <div className="w-10/12 ">
              <Label
                htmlFor="email"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ایمیل"
                  value={email}
                  onChange={onChange}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7",
                    {
                      "border-red-600": showError.email && errors.email,
                    }
                  )}
                  autoComplete="email"
                  onBlur={() => {
                    setShowError({
                      ...showError,
                      email: true,
                    });
                  }}
                />
              </div>

              {showError.email && errors.email && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">{errors.email}</p>
                </div>
              )}
            </div>
            <div className="w-10/12">
              <Label
                htmlFor="password"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="رمز عبور"
                  value={password}
                  onChange={onChange}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    {
                      "border-red-600": showError.password && errors.password,
                    }
                  )}
                  autoComplete="new-password"
                  onBlur={() => {
                    setShowError({
                      ...showError,
                      password: true,
                    });
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  aria-label={showPwd ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {showError.password && errors.password && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">{errors.password}</p>
                </div>
              )}
            </div>
            <div className="w-10/12">
              <Label
                htmlFor="confirmPassword"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPwd2 ? "text" : "password"}
                  placeholder=" تکرار رمز عبور"
                  value={confirmPassword}
                  onChange={onChange}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    {
                      "border-red-600": showError.confirmPassword,
                    }
                  )}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd2((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  aria-label={showPwd2 ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd2 ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {showError.confirmPassword && errors.confirmPassword && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.confirmPassword}
                  </p>
                </div>
              )}
            </div>
            <Button
              type="submit"
              className="w-3/12 text-sm rounded-full self-end ml-8 mt-3 bg-primary"
              disabled={!isValid}
            >
              ثبت نام
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
