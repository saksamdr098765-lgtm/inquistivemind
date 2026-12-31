"use client";

import { useEffect, useState } from "react";
import { Camera, Check, X, Loader2 } from "lucide-react";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";

function getInitials(name) {
  if (!name || typeof name !== "string") return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export default function ProfileSidebar({
  user,
  profile,
  onImageUpload,
  isUploading,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleCancel = () => {
    if (preview) URL.revokeObjectURL(preview);
    setSelectedFile(null);
    setPreview("");
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    onImageUpload(selectedFile, () => {
      setSelectedFile(null);
      setPreview("");
    });
  };

  const imageSrc =
    preview ||
    user?.profileImage?.url ||
    (typeof user?.profileImage === "string" ? user.profileImage : "");
  const initials = getInitials(user?.fullName || user?.name);

  const isTeacher = user?.role === "teacher";
  const isAdmin = user?.role === "admin";

  const infoRows = isAdmin
    ? [
        { label: "Role", value: "Administrator" },
        { label: "Account Status", value: user?.status || "Active" },
      ]
    : isTeacher
    ? [
        { label: "Subject", value: profile?.subject || "Not set" },
        { label: "Experience", value: profile?.experience || "Not set" },
        { label: "Mode", value: profile?.mode || "Not set" },
        { label: "Directory", value: profile?.isPublished ? "Public" : "Private" },
      ]
    : [
        { label: "Student ID", value: profile?.studentId || "Not Assigned" },
        { label: "Current Batch", value: profile?.batch?.name || "Not Assigned" },
        {
          label: "Primary Course",
          value: profile?.enrolledCourses?.[0]?.title || "No Active Course",
        },
        {
          label: "Assigned Trainer",
          value: profile?.batch?.teacher?.user?.fullName || "Not Assigned",
        },
        {
          label: "Admission Date",
          value: profile?.admissionDate
            ? new Date(profile.admissionDate).toLocaleDateString("en-IN")
            : "—",
        },
      ];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="h-1.5 w-full bg-yellow-400" />

      <div className="p-5">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={user?.fullName || "Profile photo"}
                className="h-20 w-20 rounded-full border border-slate-200 object-cover object-top"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-yellow-300 bg-yellow-100 text-xl font-semibold text-yellow-900">
                {initials}
              </div>
            )}

            {!selectedFile ? (
              <>
                <label
                  htmlFor="profileImage"
                  className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white bg-slate-900 text-white shadow-xs transition-colors hover:bg-yellow-400 hover:text-slate-950"
                  title="Upload profile picture"
                >
                  <Camera className="h-3.5 w-3.5" />
                </label>

                <input
                  id="profileImage"
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleChange}
                />
              </>
            ) : (
              <div className="absolute -bottom-1 -right-2 flex gap-1">
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={isUploading}
                  aria-label="Confirm upload"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white bg-emerald-600 text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                >
                  {isUploading ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <Check className="h-3 w-3" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isUploading}
                  aria-label="Cancel upload"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white bg-rose-600 text-white shadow-xs transition-colors hover:bg-rose-700 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          <h3 className="mt-3 text-base font-semibold text-slate-900 break-words max-w-full">
            {user?.fullName || (isAdmin ? "Administrator" : isTeacher ? "Instructor" : "Student")}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 break-all max-w-full">
            {user?.email}
          </p>

          <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
            {isAdmin ? (
              <PortalBadge variant="yellow" size="sm">Admin</PortalBadge>
            ) : isTeacher ? (
              <>
                <PortalBadge variant={user?.approvalStatus || "approved"} size="sm">
                  {user?.approvalStatus || "approved"}
                </PortalBadge>
                {profile?.isPublished !== undefined && (
                  <PortalBadge variant={profile.isPublished ? "active" : "default"} size="sm">
                    {profile.isPublished ? "Public" : "Private"}
                  </PortalBadge>
                )}
              </>
            ) : (
              <PortalBadge variant="yellow" size="sm">
                {profile?.languageLevel || "Beginner"}
              </PortalBadge>
            )}
          </div>
        </div>

        <dl className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
          {infoRows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-3 py-2.5 text-xs">
              <dt className="shrink-0 font-medium text-slate-500">{row.label}</dt>
              <dd className="min-w-0 truncate text-right font-medium text-slate-900">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
