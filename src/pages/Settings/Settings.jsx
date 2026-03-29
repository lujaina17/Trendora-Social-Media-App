import { Button, Input, Card } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { KeyRound } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [isLoading, setIsLoading] = useState(false);

  // الـ Validation Schema (نفس شروط الصورة)
  const validationSchema = Yup.object({
    password: Yup.string().required("Current password is required"),
    newPassword: Yup.string()
      .required("New password is required")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "At least 8 characters with uppercase, lowercase, number, and special character"
      ),
    confirmPassword: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("newPassword")], "Passwords must match"),
  });

  const formik = useFormik({
    initialValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const { data } = await axios.patch(
          "https://route-posts.routemisr.com/users/change-password",
          {
            password: values.password,
            newPassword: values.newPassword,
          },
          {
            headers: { token: localStorage.getItem("token") },
          }
        );

        if (data.message === "success") {
          toast.success("Password updated successfully! 🔐");
          // لو الـ API بعت Token جديد بنخزنه
          if (data.token) localStorage.setItem("token", data.token);
          formik.resetForm();
        }
      } catch (err) {
        toast.error(err.response?.data?.message || "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-[#f0f2f5]">
      <Card className="w-full max-w-[550px] p-8 shadow-lg border-none">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <KeyRound size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Change Password</h1>
            <p className="text-gray-500 text-sm">Keep your account secure by using a strong password.</p>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <Input
            type="password"
            label="Current password"
            placeholder="Enter current password"
            variant="bordered"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={!!(formik.touched.password && formik.errors.password)}
            errorMessage={formik.errors.password}
          />

          <Input
            type="password"
            label="New password"
            placeholder="Enter new password"
            variant="bordered"
            name="newPassword"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={!!(formik.touched.newPassword && formik.errors.newPassword)}
            errorMessage={formik.errors.newPassword}
          />

          <Input
            type="password"
            label="Confirm new password"
            placeholder="Re-enter new password"
            variant="bordered"
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            isInvalid={!!(formik.touched.confirmPassword && formik.errors.confirmPassword)}
            errorMessage={formik.errors.confirmPassword}
          />

          <Button 
            type="submit" 
            color="primary" 
            className="w-full font-bold h-12 text-lg mt-4 shadow-md shadow-blue-200"
            isLoading={isLoading}
          >
            Update password
          </Button>
        </form>
      </Card>
    </div>
  );
}