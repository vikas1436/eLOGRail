import { useState } from "react";
import { RotateCcw, Save, Edit, Trash2 } from "lucide-react";
import { readStorage } from "./setupUtils";

const USER_MASTER_ROLES = [
  "ADMINISTRATOR",
  "ADMIN",
  "PORT",
  "FINANCE",
  "OPERATION",
  "RAIL",
  "SALES",
  "MANAGEMENT",
  "Director",
  "FINANCE_HEAD",
  "FBD_USER",
  "New Role",
];

const USER_MASTER_TERMINALS = [
  "Associated Container Terminals Limited",
  "MKPP",
  "J NEHRU PORT TRUST",
  "MUNDRA PORTCONTAINER TERMINAL",
];

const INITIAL_USER_IDS = [
  "ONE", "MIS", "akant", "amit", "anurag", "Arun", "arvind",
  "Ashish", "ashok", "Austin", "adutta", "Avneet", "bharat",
  "bhavin", "CHANDANMATP", "COSCOSHIP", "Chandank",
  "Chanderpal", "FBDOPS1", "FBDOPS2", "Gajender", "gaurav",
  "Gauravm", "Himanshu", "hitendra", "ISHAN", "jignesh",
  "Karikalan", "MAJHA", "MSCMED", "MJHA", "Mansi", "Mohit",
  "NAVIOSHIP", "nitins", "naveen", "nishant", "POONAM",
  "prabhkaran", "pratichi", "Priyanshu", "rkshukla", "CH0226",
  "rsingh", "rajkumar", "fincon", "rajesh", "Rajeshfin",
  "rajiv", "rakeshs", "Raveesh", "rupesh", "SUPPORT",
  "SUPPORT1", "SURAJ", "sales", "shigeo", "shiro", "sshukla",
  "tadatsugu", "Tanu", "umas", "virendra", "admin",
  "akanksha", "gauravb", "PCHAUDARY", "raj esht",
];

const createEmptyUser = () => ({
  userId: "",
  password: "",
  userName: "",
  emailId: "support@trac1.in",
  department: "OPERATION",
  designation: "CEO",
  userType: "INTERNAL",
  activeUser: true,
  regMA1: false,
  regMA2: false,
  roles: [],
  terminals: [],
});

export default function UserMaster() {
  const [userForm, setUserForm] = useState(createEmptyUser);

  const [users, setUsers] = useState(() =>
    readStorage(
      "elograil_user_master",
      INITIAL_USER_IDS.map((userId) => ({
        ...createEmptyUser(),
        userId,
        userName: userId,
      }))
    )
  );

  const [editingUser, setEditingUser] = useState(null);
  const [userMessage, setUserMessage] = useState("");
  const [userSearch, setUserSearch] = useState("");

  const updateUserField = (e) => {
    const { name, value, type, checked } = e.target;

    setUserForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setUserMessage("");
  };

  const toggleUserSelection = (field, value) => {
    setUserForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));

    setUserMessage("");
  };

  const clearUserForm = () => {
    setUserForm(createEmptyUser());
    setEditingUser(null);
    setUserMessage("");
  };

  const saveUser = (e) => {
    e.preventDefault();

    if (
      !userForm.userId.trim() ||
      !userForm.password ||
      !userForm.userName.trim()
    ) {
      setUserMessage("Please fill all mandatory fields.");
      return;
    }

    if (userForm.roles.length === 0) {
      setUserMessage("Please select at least one Role.");
      return;
    }

    if (userForm.terminals.length === 0) {
      setUserMessage("Please select at least one Terminal.");
      return;
    }

    const duplicate = users.some(
      (user) =>
        user.userId.toLowerCase() === userForm.userId.trim().toLowerCase() &&
        user.userId !== editingUser
    );

    if (duplicate) {
      setUserMessage("This User ID already exists.");
      return;
    }

    const record = {
      ...userForm,
      userId: userForm.userId.trim(),
      userName: userForm.userName.trim(),
    };

    const updated = editingUser
      ? users.map((user) =>
          user.userId === editingUser ? record : user
        )
      : [...users, record];

    try {
      localStorage.setItem("elograil_user_master", JSON.stringify(updated));
      setUsers(updated);
      clearUserForm();
      setUserMessage("User saved successfully.");
    } catch (error) {
      console.error(error);
      setUserMessage("Unable to save user.");
    }
  };

  const editUser = (user) => {
    setUserForm({
      ...createEmptyUser(),
      ...user,
      roles: user.roles || [],
      terminals: user.terminals || [],
    });

    setEditingUser(user.userId);
    setUserMessage("");
  };

  const deleteUser = (userId) => {
    if (!window.confirm("Delete this user?")) return;

    const updated = users.filter((user) => user.userId !== userId);

    localStorage.setItem("elograil_user_master", JSON.stringify(updated));
    setUsers(updated);

    if (editingUser === userId) {
      clearUserForm();
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.userId} ${user.userName} ${user.emailId}`
      .toLowerCase()
      .includes(userSearch.toLowerCase())
  );

  return (
    <div className="w-full space-y-4 pb-6">
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 py-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">User Master</h2>
          <p className="mt-1 text-xs text-slate-500">
            Create and manage system users
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={clearUserForm}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw size={15} /> Reset
          </button>

          <button
            type="submit"
            form="user-master-form"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Save size={15} /> {editingUser ? "Update User" : "Save User"}
          </button>
        </div>
      </div>

      <form
        id="user-master-form"
        onSubmit={saveUser}
        className="space-y-4"
      >
        {/* USER INFORMATION */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="mb-4 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-800">
            User Information
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["userId", "User ID", true],
              ["password", "Password", true],
              ["userName", "User Name", true],
              ["emailId", "Email ID", false],
              ["department", "Department", false],
              ["designation", "Designation", false],
              ["userType", "User Type", false],
            ].map(([name, label, required]) => (
              <div key={name} className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-600">
                  {label}
                  {required && <span className="text-red-500"> *</span>}
                </label>

                <input
                  name={name}
                  type={
                    name === "password"
                      ? "password"
                      : name === "emailId"
                      ? "email"
                      : "text"
                  }
                  value={userForm[name]}
                  onChange={updateUserField}
                  placeholder={`Enter ${label}`}
                  required={required}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-5 border-t border-slate-100 pt-4">
            {[
              ["activeUser", "Active User"],
              ["regMA1", "Reg. MA 1"],
              ["regMA2", "Reg. MA 2"],
            ].map(([name, label]) => (
              <label
                key={name}
                className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700"
              >
                <input
                  type="checkbox"
                  name={name}
                  checked={userForm[name]}
                  onChange={updateUserField}
                  className="h-4 w-4 accent-blue-600"
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        {/* ROLE SELECTION */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">
              Role Selection <span className="text-red-500">*</span>
            </h3>
            <span className="text-xs text-slate-500">
              {userForm.roles.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {USER_MASTER_ROLES.map((role) => (
              <label
                key={role}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-700 hover:bg-blue-50"
              >
                <input
                  type="checkbox"
                  checked={userForm.roles.includes(role)}
                  onChange={() => toggleUserSelection("roles", role)}
                  className="h-4 w-4 accent-blue-600"
                />
                {role}
              </label>
            ))}
          </div>
        </div>

        {/* TERMINAL SELECTION */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">
              Terminal Selection <span className="text-red-500">*</span>
            </h3>
            <span className="text-xs text-slate-500">
              {userForm.terminals.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {USER_MASTER_TERMINALS.map((terminal) => (
              <label
                key={terminal}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-700 hover:bg-blue-50"
              >
                <input
                  type="checkbox"
                  checked={userForm.terminals.includes(terminal)}
                  onChange={() =>
                    toggleUserSelection("terminals", terminal)
                  }
                  className="h-4 w-4 accent-blue-600"
                />
                {terminal}
              </label>
            ))}
          </div>
        </div>

        {userMessage && (
          <p className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {userMessage}
          </p>
        )}
      </form>

      {/* EXISTING USER LIST */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Existing User List
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Total Users: {users.length}
            </p>
          </div>

          <input
            type="search"
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            placeholder="Search User..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-400 sm:w-64"
          />
        </div>

        <div className="max-h-[420px] overflow-auto">
          <table className="w-full min-w-[650px] border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">User ID</th>
                <th className="px-4 py-3">User Name</th>
                <th className="px-4 py-3">Email ID</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.userId}
                  className="border-t border-slate-100 hover:bg-blue-50/50"
                >
                  <td className="px-4 py-3 font-semibold text-slate-700">
                    {user.userId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {user.userName}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {user.emailId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {user.department}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                        user.activeUser
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {user.activeUser ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => editUser(user)}
                        title="Edit User"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-blue-600 hover:bg-blue-50"
                      >
                        <Edit size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteUser(user.userId)}
                        title="Delete User"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-8 text-center text-slate-400"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
