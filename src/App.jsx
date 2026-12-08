import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api, Link, navigate, usePath } from "./lib/index.js";
import {
  clearAdmin,
  setAdmin,
  setChecking,
  withSavedAdminPreferences,
} from "./store/index.js";
import { DashboardLayout } from "./layout/index.js";
import { LoadingScreen } from "./components/common/index.js";
import {
  AttentionPage,
  AuthPage,
  OverviewPage,
  PartnerApplicationsPage,
  PaymentManagementPage,
  SettingsPage,
  TopUpReviewPage,
  UsersPage,
} from "./pages/index.js";

const PAYMENT_SECTIONS = [
  "/dashboard/withdrawals",
  "/dashboard/refunds",
  "/dashboard/disputes",
  "/dashboard/reports",
];

function DashboardContent({ path, user }) {
  if (path === "/dashboard/users") return <UsersPage />;
  if (path === "/dashboard/partners") return <PartnerApplicationsPage />;
  if (path === "/dashboard/topups") return <TopUpReviewPage />;
  if (path === "/dashboard/settings") return <SettingsPage user={user} />;
  if (path === "/dashboard/attention") return <AttentionPage />;
  if (
    path.startsWith("/dashboard/payments") ||
    PAYMENT_SECTIONS.includes(path)
  ) {
    return <PaymentManagementPage section={path.split("/").pop()} />;
  }
  return <OverviewPage user={user} />;
}

export default function App() {
  const dispatch = useDispatch();
  const { user, status } = useSelector((state) => state.auth);
  const path = usePath();

  useEffect(() => {
    let active = true;
    dispatch(setChecking());
    api("/api/admin/auth/me")
      .then((data) => {
        if (active && data.success) {
          dispatch(setAdmin(withSavedAdminPreferences(data.user)));
        } else if (active) {
          dispatch(clearAdmin());
        }
      })
      .catch(() => {
        if (active) dispatch(clearAdmin());
      });
    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    if (
      status !== "checking" &&
      path.startsWith("/dashboard") &&
      (!user || user.role !== "admin")
    ) {
      navigate("/login");
    }
    if (
      status !== "checking" &&
      user?.role === "admin" &&
      ["/login", "/register", "/"].includes(path)
    ) {
      navigate("/dashboard");
    }
  }, [path, status, user]);

  const signOut = async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } catch {
      /* local session is cleared either way */
    }
    dispatch(clearAdmin());
    navigate("/login");
  };

  if (path.startsWith("/dashboard")) {
    if (status === "checking" || !user || user.role !== "admin")
      return <LoadingScreen />;
    return (
      <DashboardLayout path={path} user={user} onSignOut={signOut}>
        <DashboardContent path={path} user={user} />
      </DashboardLayout>
    );
  }

  if (
    status === "checking" ||
    (user?.role === "admin" && ["/login", "/register", "/"].includes(path))
  ) {
    return <LoadingScreen />;
  }

  if (path === "/register") {
    return (
      <AuthPage
        title="Create your admin account"
        subtitle="Private setup for the DateNexa administrator."
        onSubmit={async (form) => {
          const data = await api("/api/admin/auth/register", {
            method: "POST",
            body: JSON.stringify(form),
          });
          dispatch(setAdmin(withSavedAdminPreferences(data.user)));
          navigate("/dashboard");
        }}
        fields={["name", "email", "password", "setupKey"]}
        submitLabel="Create admin account"
        footer={
          <p>
            Already set up? <Link to="/login">Sign in</Link>
          </p>
        }
      />
    );
  }

  if (path === "/forgot-password") {
    return (
      <AuthPage
        title="Reset your password"
        subtitle="We will email you a secure, one time reset link."
        onSubmit={async (form) => {
          const data = await api("/api/admin/auth/forgot-password", {
            method: "POST",
            body: JSON.stringify(form),
          });
          return data.message;
        }}
        fields={["email"]}
        submitLabel="Send reset link"
        footer={
          <p>
            <Link to="/login">Back to sign in</Link>
          </p>
        }
      />
    );
  }

  if (path === "/reset-password") {
    return (
      <AuthPage
        title="Choose a new password"
        subtitle="Reset links expire after a short time and can only be used once."
        onSubmit={async (form) => {
          const token =
            new URLSearchParams(window.location.hash.slice(1)).get("token") ||
            "";
          const data = await api("/api/auth/reset-password", {
            method: "POST",
            body: JSON.stringify({
              ...form,
              token,
              confirmPassword: form.confirmPassword,
            }),
          });
          window.history.replaceState({}, "", "/login");
          return data.message;
        }}
        fields={["password", "confirmPassword"]}
        submitLabel="Update password"
        footer={
          <p>
            <Link to="/login">Back to sign in</Link>
          </p>
        }
      />
    );
  }

  return (
    <AuthPage
      title="Welcome back"
      subtitle="Sign in to manage your DateNexa website."
      onSubmit={async (form) => {
        const data = await api("/api/admin/auth/login", {
          method: "POST",
          body: JSON.stringify(form),
        });
        dispatch(setAdmin(withSavedAdminPreferences(data.user)));
        navigate("/dashboard");
      }}
      fields={["email", "password"]}
      submitLabel="Sign in to dashboard"
      footer={
        <div className="auth-links">
          <Link to="/forgot-password">Forgot password?</Link>
          <span>
            First time? <Link to="/register">Set up admin</Link>
          </span>
        </div>
      }
    />
  );
}
