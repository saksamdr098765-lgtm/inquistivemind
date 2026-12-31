"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  XCircle,
  Info,
  Clock,
  Globe,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  ExternalLink,
  FileText,
  Shield,
  Trash2,
  Loader2,
  Handshake,
  GraduationCap,
  User,
  Laptop,
  History,
  BookOpen,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import {
  useAdminReviewTutorApplicationMutation,
  useAdminPublishTeacherMutation,
  useAdminUnpublishTeacherMutation,
  useAdminUpdateTeacherPublicSettingsMutation,
  useAdminDeleteTutorApplicationMutation,
} from "@/app/mutations/AdminMutations";

import PortalInput from "@/app/Components/portal-ui/PortalInput";
import PortalBadge from "@/app/Components/portal-ui/PortalBadge";
import PortalButton from "@/app/Components/portal-ui/PortalButton";
import PortalTabs from "@/app/Components/portal-ui/PortalTabs";
import DeleteConfirmModal from "@/app/Components/portal-ui/DeleteConfirmModal";

const readableFieldLabels = {
  fullName: "Full Name",
  city: "City & Service Area",
  subject: "Subject Specialization",
  experience: "Teaching Experience",
  qualification: "Academic Qualifications",
  studentLevel: "Target Student Levels",
  mode: "Teaching Modes",
  bio: "Teacher Bio / Intro",
  availability: "Available Days",
  timeSlot: "Preferred Time Slots",
  profileImage: "Profile Photo",
  headline: "Tagline / Headline",
  hourlyRate: "Hourly Rates",
  rating: "Student Rating & Reviews",
};

export default function TutorApplicationDetailView({
  application,
  onApplicationUpdated,
  onApplicationDeleted,
  isModal = false,
}) {
  const router = useRouter();
  const [app, setApp] = useState(application);
  const [activeTab, setActiveTab] = useState("review");

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const deleteMutation = useAdminDeleteTutorApplicationMutation(() => {
    setIsDeleteOpen(false);
    if (onApplicationDeleted) {
      onApplicationDeleted();
    } else {
      router.push("/admin-panel/tutor-applications");
    }
  });

  const [reviewNote, setReviewNote] = useState("");
  const [actionType, setActionType] = useState(null);
  const [actionMessage, setActionMessage] = useState("");
  const [pendingAction, setPendingAction] = useState(null);

  const [headline, setHeadline] = useState(
    () =>
      application?.teacher?.headline ||
      `${application?.subject || "Academic"} Instructor`
  );
  const [rateMin, setRateMin] = useState(
    () => application?.teacher?.hourlyRate?.min || 500
  );
  const [rateMax, setRateMax] = useState(
    () => application?.teacher?.hourlyRate?.max || 1500
  );
  const [allowedFields, setAllowedFields] = useState(() =>
    application?.teacher?.allowedPublicFields?.length
      ? application.teacher.allowedPublicFields
      : [
          "fullName",
          "city",
          "subject",
          "experience",
          "qualification",
          "studentLevel",
          "mode",
          "bio",
          "availability",
          "timeSlot",
          "profileImage",
          "headline",
          "hourlyRate",
          "rating",
        ]
  );

  const reviewMutation = useAdminReviewTutorApplicationMutation(app?._id, (res) => {
    if (res?.application) {
      const updated = {
        ...app,
        status: res.application.status,
        teacher: res.teacher || app.teacher,
        reviewNotes: res.application.reviewNotes || app.reviewNotes,
      };
      setApp(updated);
      if (onApplicationUpdated) onApplicationUpdated(updated);
    }
    setReviewNote("");
    setActionType(null);
    setActionMessage("");
  });

  const publishMutation = useAdminPublishTeacherMutation(app?.teacher?._id, () => {
    const updated = {
      ...app,
      teacher: { ...app.teacher, isPublished: true },
    };
    setApp(updated);
    if (onApplicationUpdated) onApplicationUpdated(updated);
  });

  const unpublishMutation = useAdminUnpublishTeacherMutation(app?.teacher?._id, () => {
    const updated = {
      ...app,
      teacher: { ...app.teacher, isPublished: false },
    };
    setApp(updated);
    if (onApplicationUpdated) onApplicationUpdated(updated);
  });

  const publicSettingsMutation = useAdminUpdateTeacherPublicSettingsMutation(
    app?.teacher?._id,
    () => {
      if (onApplicationUpdated) onApplicationUpdated(app);
    }
  );

  const handleReviewAction = (newStatus) => {
    if (newStatus === "rejected" && !actionMessage.trim()) {
      toast.error("Please provide a rejection reason for the applicant.");
      return;
    }
    if (newStatus === "info_requested" && !actionMessage.trim()) {
      toast.error("Please specify what additional information or documents are required.");
      return;
    }

    setPendingAction(newStatus);
    reviewMutation.mutate(
      {
        status: newStatus,
        note: reviewNote,
        infoMessage: newStatus === "info_requested" ? actionMessage : "",
        rejectionReason: newStatus === "rejected" ? actionMessage : "",
      },
      {
        onSettled: () => setPendingAction(null),
      }
    );
  };

  const handleTogglePublish = () => {
    if (!app?.teacher?._id) {
      toast.error("Tutor application must be approved before publishing to public directory.");
      return;
    }

    if (app.teacher.isPublished) {
      unpublishMutation.mutate();
    } else {
      publishMutation.mutate({
        headline,
        hourlyRate: { min: rateMin, max: rateMax, currency: "INR" },
        allowedPublicFields: allowedFields,
      });
    }
  };

  const handleSavePublicSettings = (e) => {
    e.preventDefault();
    if (!app?.teacher?._id) return;
    publicSettingsMutation.mutate({
      headline,
      hourlyRate: { min: rateMin, max: rateMax, currency: "INR" },
      allowedPublicFields: allowedFields,
    });
  };

  const toggleFieldPermission = (field) => {
    setAllowedFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
    );
  };

  if (!app) return null;

  const isPublished = Boolean(app.teacher?.isPublished);

  return (
    <div className="space-y-5">
      {/* Applicant Summary Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-yellow-200 bg-yellow-50 text-lg font-semibold text-yellow-900">
            {app.fullName?.charAt(0)?.toUpperCase() || "T"}
          </div>

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-slate-900 leading-tight break-words">
                {app.fullName}
              </h3>
              <PortalBadge variant={app.status} size="sm">
                {app.status}
              </PortalBadge>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  isPublished
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {isPublished ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                {isPublished ? "Live" : "Private"}
              </span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                #{app._id?.slice(-6)?.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <a
                href={`mailto:${app.email}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 break-all sm:break-normal"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>{app.email}</span>
              </a>
              {app.phone && (
                <a
                  href={`tel:${app.phone}`}
                  className="inline-flex items-center gap-1.5 font-mono hover:text-slate-900"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{app.phone}</span>
                </a>
              )}
              {app.city && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{app.city}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>Applied {new Date(app.createdAt).toLocaleDateString()}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {app.status === "approved" && (
            <Link
              href="/admin-panel/matching"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
            >
              <Handshake className="h-3.5 w-3.5" />
              <span>Match students</span>
            </Link>
          )}
          {isModal && (
            <Link
              href={`/admin-panel/tutor-applications/${app._id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <span>Full page</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </Link>
          )}
          <PortalButton
            variant="dangerOutline"
            size="sm"
            icon={Trash2}
            disabled={deleteMutation.isPending}
            onClick={() => setIsDeleteOpen(true)}
          >
            Delete
          </PortalButton>
        </div>
      </div>

      {/* Tabs */}
      <PortalTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "review", label: "Application Dossier", icon: FileText },
          {
            id: "publish",
            label: "Public Directory",
            icon: Globe,
            badge: (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                  isPublished
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {isPublished ? "Live" : "Private"}
              </span>
            ),
          },
        ]}
      />

      {/* Tab 1: Review */}
      {activeTab === "review" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
          <div className="space-y-4 lg:col-span-7 xl:col-span-8 min-w-0">
            {/* Key credentials grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-yellow-200/80 bg-yellow-50/40 p-3.5 sm:col-span-2">
                <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-yellow-800">
                  <BookOpen className="h-3.5 w-3.5" />
                  Primary Subject
                </p>
                <p className="mt-1 text-base font-semibold text-slate-900">
                  {app.subject || "Not specified"}
                </p>
              </div>

              {[
                { icon: GraduationCap, label: "Qualification", value: app.qualification || "Not specified" },
                { icon: Briefcase, label: "Experience", value: app.experience || "Not specified" },
                { icon: User, label: "Target Student Level", value: app.studentLevel || "All student levels" },
                { icon: Laptop, label: "Teaching Mode", value: app.mode || "Online Classes" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-3.5"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    <Icon className="h-3.5 w-3.5 text-slate-400" />
                    {label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900 break-words">{value}</p>
                </div>
              ))}
            </div>

            {/* Availability */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Schedule & Availability
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-600">Available Days</p>
                  <div className="flex flex-wrap gap-1.5">
                    {app.availability?.length ? (
                      app.availability.map((day) => (
                        <span
                          key={day}
                          className="rounded-md border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-900"
                        >
                          {day}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">Flexible schedule</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-600">Preferred Slots</p>
                  <div className="flex flex-wrap gap-1.5">
                    {app.timeSlot?.length ? (
                      app.timeSlot.map((slot) => (
                        <span
                          key={slot}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {slot}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">Flexible timing</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            {app.bio && (
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Statement & Introduction
                </h4>
                <p className="whitespace-pre-line text-sm text-slate-700 leading-relaxed break-words">
                  {app.bio}
                </p>
              </div>
            )}

            {/* Review History */}
            {app.reviewNotes?.length > 0 && (
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3">
                <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <History className="h-3.5 w-3.5" />
                  Review History ({app.reviewNotes.length})
                </h4>
                <div className="divide-y divide-slate-100">
                  {app.reviewNotes.map((n, i) => (
                    <div key={i} className="py-2.5 first:pt-0 last:pb-0 text-xs">
                      <p className="font-medium text-slate-800 break-words">{n.note}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Decision Console */}
          <div className="space-y-4 lg:col-span-5 xl:col-span-4 lg:sticky lg:top-20 min-w-0">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-slate-700" />
                  <h4 className="text-sm font-semibold text-slate-900">Review Decision</h4>
                </div>
                <PortalBadge variant={app.status} size="sm">
                  {app.status}
                </PortalBadge>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={reviewMutation.isPending || app.status === "approved"}
                  onClick={() => handleReviewAction("approved")}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border p-3 text-xs font-medium transition-colors ${
                    app.status === "approved"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 cursor-default"
                      : "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                  }`}
                >
                  {reviewMutation.isPending && pendingAction === "approved" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  <span>Approve</span>
                </button>

                <button
                  type="button"
                  disabled={reviewMutation.isPending || app.status === "under_review"}
                  onClick={() => handleReviewAction("under_review")}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border p-3 text-xs font-medium transition-colors ${
                    app.status === "under_review"
                      ? "border-sky-200 bg-sky-50 text-sky-700 cursor-default"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-800 cursor-pointer"
                  }`}
                >
                  {reviewMutation.isPending && pendingAction === "under_review" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                  <span>Under Review</span>
                </button>

                <button
                  type="button"
                  disabled={reviewMutation.isPending}
                  onClick={() => {
                    setActionType(actionType === "info_requested" ? null : "info_requested");
                    setActionMessage(app.infoRequestedMessage || "");
                  }}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border p-3 text-xs font-medium transition-colors cursor-pointer ${
                    actionType === "info_requested"
                      ? "border-yellow-500 bg-yellow-400 text-slate-950 font-semibold"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-amber-50 hover:border-amber-300"
                  }`}
                >
                  <Info className="h-4 w-4" />
                  <span>Request Info</span>
                </button>

                <button
                  type="button"
                  disabled={reviewMutation.isPending}
                  onClick={() => {
                    setActionType(actionType === "rejected" ? null : "rejected");
                    setActionMessage(app.rejectionReason || "");
                  }}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg border p-3 text-xs font-medium transition-colors cursor-pointer ${
                    actionType === "rejected"
                      ? "border-rose-600 bg-rose-600 text-white font-semibold"
                      : "border-slate-200 bg-white text-rose-600 hover:bg-rose-50 hover:border-rose-300"
                  }`}
                >
                  <XCircle className="h-4 w-4" />
                  <span>Reject</span>
                </button>
              </div>

              {actionType && (
                <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-medium text-slate-800">
                      {actionType === "info_requested"
                        ? "Missing documents or details"
                        : "Reason for rejection"}
                    </label>
                    <button
                      type="button"
                      onClick={() => setActionType(null)}
                      className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <textarea
                    rows={3}
                    value={actionMessage}
                    onChange={(e) => setActionMessage(e.target.value)}
                    placeholder={
                      actionType === "info_requested"
                        ? "Specify which documents or information are needed..."
                        : "Provide a clear reason for rejecting this application..."
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
                  />

                  <PortalButton
                    variant={actionType === "info_requested" ? "primary" : "danger"}
                    size="sm"
                    isLoading={reviewMutation.isPending && pendingAction === actionType}
                    disabled={reviewMutation.isPending || !actionMessage.trim()}
                    onClick={() => handleReviewAction(actionType)}
                    className="w-full"
                  >
                    Confirm {actionType === "info_requested" ? "Info Request" : "Rejection"}
                  </PortalButton>
                </div>
              )}

              <div className="space-y-1.5 border-t border-slate-200/80 pt-3">
                <label className="block text-xs font-medium text-slate-600">
                  Internal Note (Private)
                </label>
                <textarea
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="Optional private interview or vetting note..."
                  rows={2}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/30"
                />
              </div>
            </div>

            {app.status === "approved" && (
              <div className="rounded-xl border border-yellow-200/80 bg-yellow-50/50 p-4 space-y-2.5">
                <p className="text-xs font-semibold text-slate-900">Ready for matching</p>
                <p className="text-[11px] text-slate-600">
                  This tutor is approved and eligible to be matched with student requirements.
                </p>
                <Link
                  href="/admin-panel/matching"
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-yellow-500/40 bg-yellow-400 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-yellow-300"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  <span>Open Matching Console</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Public Directory */}
      {activeTab === "publish" && (
        <div className="space-y-5">
          {app.status !== "approved" ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-8 text-center space-y-2.5">
              <Info className="mx-auto h-6 w-6 text-slate-400" />
              <h4 className="text-sm font-semibold text-slate-900">
                Approve application first
              </h4>
              <p className="mx-auto max-w-sm text-xs text-slate-500">
                Tutors must be approved on the Application Dossier tab before configuring public directory visibility.
              </p>
              <div className="pt-1">
                <PortalButton size="sm" onClick={() => setActiveTab("review")}>
                  Return to Review
                </PortalButton>
              </div>
            </div>
          ) : (
            <>
              <div
                className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                  isPublished
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-slate-200 bg-slate-50/60"
                }`}
              >
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Directory Visibility:{" "}
                    <span className={isPublished ? "text-emerald-700" : "text-slate-600"}>
                      {isPublished ? "Published (Live)" : "Private (Hidden)"}
                    </span>
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 max-w-xl">
                    {isPublished
                      ? "Visible on the public tutor directory and eligible for recommendations."
                      : "Hidden from public search until explicitly published."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {isPublished && app.teacher?._id && (
                    <Link
                      href={`/tutors/${app.teacher._id}`}
                      target="_blank"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      <span>Preview</span>
                    </Link>
                  )}
                  <PortalButton
                    variant={isPublished ? "dangerOutline" : "primary"}
                    size="sm"
                    icon={isPublished ? EyeOff : Globe}
                    isLoading={publishMutation.isPending || unpublishMutation.isPending}
                    onClick={handleTogglePublish}
                  >
                    {isPublished ? "Make Private" : "Publish Profile"}
                  </PortalButton>
                </div>
              </div>

              <form onSubmit={handleSavePublicSettings} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-4 lg:col-span-5">
                    <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Directory Specs
                    </h5>
                    <PortalInput
                      label="Public Headline"
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="e.g. Certified French Instructor | 5+ Years"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <PortalInput
                        label="Min Rate (₹/hr)"
                        type="number"
                        value={rateMin}
                        onChange={(e) => setRateMin(Number(e.target.value))}
                      />
                      <PortalInput
                        label="Max Rate (₹/hr)"
                        type="number"
                        value={rateMax}
                        onChange={(e) => setRateMax(Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-3 lg:col-span-7">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Public Field Permissions
                      </h5>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 tabular-nums">
                        {allowedFields.length} enabled
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Only checked fields appear on the public website.
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {Object.entries(readableFieldLabels).map(([fieldKey, label]) => {
                        const isChecked = allowedFields.includes(fieldKey);
                        return (
                          <label
                            key={fieldKey}
                            className={`flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors select-none ${
                              isChecked
                                ? "border-yellow-300 bg-yellow-50/70 font-medium text-slate-900"
                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleFieldPermission(fieldKey)}
                              className="h-4 w-4 rounded accent-yellow-500 shrink-0"
                            />
                            <span className="truncate">{label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <PortalButton
                    type="submit"
                    disabled={publicSettingsMutation.isPending}
                    isLoading={publicSettingsMutation.isPending}
                  >
                    Save Public Settings
                  </PortalButton>
                </div>
              </form>
            </>
          )}
        </div>
      )}

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => deleteMutation.mutate(app._id)}
        title="Delete Tutor Application"
        message={`Are you sure you want to delete the tutor application for "${app.fullName}"? This will archive the application from the active review list.`}
        confirmText="Delete Application"
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
