import {
  useState,
  useMemo,
  useEffect,
  ChangeEvent,
  FormEvent,
} from "react";

import ConceptBadge from "../components/common/ConceptBadge";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";

import { User, UserRole } from "../types/user";

const Dashboard = () => {
  // Persistent State
  const [users, setUsers] = useState<User[]>(() => {
    const savedUsers =
      localStorage.getItem("react-beg-users");

    return savedUsers
      ? JSON.parse(savedUsers)
      : [];
  });

  // Form State
  const [name, setName] =useState<string>("");

  const [email, setEmail] =useState<string>("");

  const [role, setRole] = useState<UserRole>("viewer");

  const [editingId, setEditingId] = useState<number | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Validation State
  const [errors, setErrors] =useState<{ name?: string; email?: string; }>({});

  // Save users to localStorage
  useEffect(() => {
    localStorage.setItem(
      "react-beg-users",
      JSON.stringify(users)
    );
  }, [users]);

  // Stats Computation
  const stats = useMemo(() => {
    return {
      total: users.length,

      admins: users.filter(
        (user) => user.role === "admin"
      ).length,

      editors: users.filter(
        (user) => user.role === "editor"
      ).length,

      viewers: users.filter(
        (user) => user.role === "viewer"
      ).length,
    };
  }, [users]);

  // Input Handlers
  const handleNameChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setName(event.target.value);

    if (event.target.value.trim()) {
      setErrors((prev) => ({
        ...prev,
        name: undefined,
      }));
    }
  };

  const handleEmailChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setEmail(event.target.value);

    if (event.target.value.includes("@")) {
      setErrors((prev) => ({
        ...prev,
        email: undefined,
      }));
    }
  };

  // Form Submit
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const newErrors: {
      name?: string;
      email?: string;
    } = {};

    if (!name.trim()) {
      newErrors.name =
        "Name is required";
    }

    if (!email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (!email.includes("@")) {
      newErrors.email =
        "Invalid email format";
    }

    if (
      Object.keys(newErrors).length > 0
    ) {
      setErrors(newErrors);
      return;
    }

    // Update User
    if (editingId !== null) {
      setUsers(
        users.map((user) =>
          user.id === editingId
            ? {
                ...user,
                name,
                email,
                role,
              }
            : user
        )
      );
    }

    // Create User
    else {
      const newUser: User = {
        id: Date.now(),
        name,
        email,
        role,
      };

      setUsers((prev) => [
        ...prev,
        newUser,
      ]);
    }

    handleCloseModal();
  };

  // Modal Handlers
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);

    setEditingId(null);

    setName("");
    setEmail("");
    setRole("viewer");

    setErrors({});
  };

  // Edit User
  const startEdit = (user: User) => {
    setEditingId(user.id);

    setName(user.name);
    setEmail(user.email);
    setRole(user.role);

    setIsModalOpen(true);
  };

  // Remove User
  const removeUser = (
    id: number
  ) => {
    setUsers(
      users.filter(
        (user) => user.id !== id
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-16 space-y-14">
      {/* HERO SECTION */}
      <header className="pt-16 pb-10 text-center relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-blue-500/10 blur-[90px] rounded-full pointer-events-none -z-10" />

        {/* Badges */}
        <div className="flex justify-center mb-7 mt-7">
          <div className="inline-flex items-center gap-2 p-1.5 px-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <ConceptBadge
              concept="state"
              label="Hooks"
            />

            <ConceptBadge
              concept="list"
              label="Table"
            />

            <ConceptBadge
              concept="setup"
              label="Stats UI"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
          Management Center
        </h1>

        {/* Subtitle */}
        <p className="text-[#94a3b8] text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
          A modern dashboard for
          managing records with
          persistent state and
          real-time computation.
        </p>
      </header>

      {/* STATS SECTION */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              label: "Total Users",
              value: stats.total,
              icon: "👥",
              color: "text-white",
            },

            {
              label: "Admins",
              value: stats.admins,
              icon: "🛡️",
              color:
                "text-red-400",
            },

            {
              label: "Editors",
              value: stats.editors,
              icon: "✍️",
              color:
                "text-sky-400",
            },

            {
              label: "Viewers",
              value: stats.viewers,
              icon: "👁️",
              color:
                "text-emerald-400",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-sky-500/40 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-[0.75rem] uppercase tracking-[0.15em] font-bold text-[#94a3b8]">
                  {item.label}
                </span>

                <span className="text-lg opacity-80">
                  {item.icon}
                </span>
              </div>

              <h2
                className={`text-3xl font-black ${item.color}`}
              >
                {item.value}
              </h2>
            </div>
          ))}
        </div>
      </section>

      {/* DIRECTORY SECTION */}
      <section className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                User Directory
              </h2>

              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 border border-sky-500/20 text-sky-400">
                {users.length} Active
              </span>
            </div>

            <p className="text-[#94a3b8] font-medium">
              Professional User
              Management Interface
            </p>
          </div>

          <Button
            label="Add New User"
            onClick={handleOpenModal}
            variant="primary"
          />
        </div>

        {/* Table Container */}
        <div className="bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
          {users.length === 0 ? (
            <div className="py-16 px-6 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-white/[0.03] flex items-center justify-center text-4xl mb-6 opacity-50">
                👥
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                No users recorded yet
              </h3>

              <p className="text-[#94a3b8] max-w-sm mx-auto mb-8">
                Start building your
                team by adding your
                first user.
              </p>

              <Button
                label="Get Started"
                onClick={
                  handleOpenModal
                }
                variant="primary"
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="p-5 text-[0.75rem] uppercase tracking-[0.15em] font-bold text-[#94a3b8] border-b border-white/5 bg-white/[0.02]">
                      Name
                    </th>

                    <th className="p-5 text-[0.75rem] uppercase tracking-[0.15em] font-bold text-[#94a3b8] border-b border-white/5 bg-white/[0.02]">
                      Email
                    </th>

                    <th className="p-5 text-[0.75rem] uppercase tracking-[0.15em] font-bold text-[#94a3b8] border-b border-white/5 bg-white/[0.02]">
                      Role
                    </th>

                    <th className="p-5 text-right text-[0.75rem] uppercase tracking-[0.15em] font-bold text-[#94a3b8] border-b border-white/5 bg-white/[0.02]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Name */}
                      <td className="p-5 border-b border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-sm font-black text-white">
                            {user.name
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              {user.name}
                            </p>

                            <span className="text-xs text-[#64748b]">
                              ID:
                              {" "}
                              {user.id
                                .toString()
                                .slice(-6)}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="p-5 border-b border-white/5 text-[#94a3b8]">
                        {user.email}
                      </td>

                      {/* Role */}
                      <td className="p-5 border-b border-white/5">
                        <span
                          className={`px-3 py-1 rounded-lg text-[0.7rem] uppercase tracking-wider font-bold
                          ${
                            user.role ===
                            "admin"
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : user.role ===
                                "editor"
                              ? "bg-sky-500/10 text-sky-400 border border-sky-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-5 border-b border-white/5">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() =>
                              startEdit(
                                user
                              )
                            }
                            className="h-8 px-3 rounded-lg text-xs font-semibold bg-white/[0.03] border border-white/10 text-white hover:bg-sky-500 hover:border-sky-500 hover:text-[#020617] transition-all"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              removeUser(
                                user.id
                              )
                            }
                            className="h-8 px-3 rounded-lg text-xs font-semibold bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={
          editingId
            ? "Edit User"
            : "Add New User"
        }
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <Input
            label="Full Name"
            placeholder="e.g. John Doe"
            value={name}
            onChange={
              handleNameChange
            }
            error={errors.name}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={
              handleEmailChange
            }
            error={errors.email}
            required
          />

          {/* Role Select */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">
              User Role
            </label>

            <select
              value={role}
              onChange={(e) =>
                setRole(
                  e.target
                    .value as UserRole
                )
              }
              className="w-full bg-[#020617] border border-white/10 text-white p-4 rounded-xl outline-none focus:border-sky-500"
            >
              <option value="viewer">
                Viewer
              </option>

              <option value="editor">
                Editor
              </option>

              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-white/5">
            <Button
              label={
                editingId
                  ? "Update User"
                  : "Create User"
              }
              type="submit"
              variant="primary"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;