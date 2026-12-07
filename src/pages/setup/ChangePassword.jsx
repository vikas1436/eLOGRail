import { useState } from "react";
import { readStorage } from "./setupUtils";

export default function ChangePassword() {
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordMessage, setPasswordMessage] = useState("");

  const currentAuthUser = readStorage("elograil_auth_user", null);

  const updatePasswordField = (field, value) => {
    setPasswordForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetPasswordForm = () => {
    setPasswordForm({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordMessage("");
  };

  const handleChangePassword = (e) => {
    e.preventDefault();

    const savedCredentials = readStorage("elograil_login_credentials", null);

    if (!savedCredentials || !currentAuthUser) {
      setPasswordMessage("User session not found. Please login again.");
      return;
    }

    if (passwordForm.oldPassword !== savedCredentials.password) {
      setPasswordMessage("Old password is incorrect.");
      return;
    }

    if (!passwordForm.newPassword.trim()) {
      setPasswordMessage("Please enter a new password.");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordMessage("New password must be at least 6 characters.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage("New Password and Confirm Password do not match.");
      return;
    }

    if (passwordForm.oldPassword === passwordForm.newPassword) {
      setPasswordMessage("New password must be different from old password.");
      return;
    }

    const updatedCredentials = {
      ...savedCredentials,
      password: passwordForm.newPassword,
    };

    localStorage.setItem(
      "elograil_login_credentials",
      JSON.stringify(updatedCredentials)
    );

    resetPasswordForm();
    setPasswordMessage("Password changed successfully!");
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Change Password
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Update your account password
        </p>
      </div>

      <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <form onSubmit={handleChangePassword}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* USER ID */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                User ID
              </label>

              <input
                type="text"
                value={currentAuthUser?.userId || ""}
                readOnly
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600"
              />
            </div>

            {/* USER NAME */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                User Name
              </label>

              <input
                type="text"
                value={currentAuthUser?.userName || ""}
                readOnly
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-600"
              />
            </div>

            {/* OLD PASSWORD */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Old Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                required
                value={passwordForm.oldPassword}
                onChange={(e) =>
                  updatePasswordField("oldPassword", e.target.value)
                }
                placeholder="Enter old password"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
              />
            </div>

            {/* NEW PASSWORD */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                New Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                required
                minLength={6}
                value={passwordForm.newPassword}
                onChange={(e) =>
                  updatePasswordField("newPassword", e.target.value)
                }
                placeholder="Enter new password"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Confirm Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                required
                minLength={6}
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  updatePasswordField("confirmPassword", e.target.value)
                }
                placeholder="Confirm new password"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-500"
              />
            </div>
          </div>

          {/* MESSAGE */}
          {passwordMessage && (
            <p className={`mt-4 text-sm font-medium ${
              passwordMessage.includes("successfully")
                ? "text-green-600"
                : "text-red-600"
            }`}>
              {passwordMessage}
            </p>
          )}

          {/* BUTTONS */}
          <div className="mt-6 flex gap-3 border-t border-slate-100 pt-4">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Update Password
            </button>

            <button
              type="button"
              onClick={resetPasswordForm}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset
            </button>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            * Mandatory field
          </p>
        </form>
      </div>
    </div>
  );
}
