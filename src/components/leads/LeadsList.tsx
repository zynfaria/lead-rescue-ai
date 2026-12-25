
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import styles from "./LeadsList.module.css";

type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Converted"
  | "Lost";

type LeadPriority = "Urgent" | "High" | "Normal";

type Lead = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  priority: LeadPriority;
  status: LeadStatus;
  created_at: string;
};

const statuses: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Converted",
  "Lost",
];

function formatCreatedDate(dateString: string) {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (first: Date, second: Date) =>
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate();

  const time = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  if (sameDay(date, today)) {
    return `Today, ${time}`;
  }

  if (sameDay(date, yesterday)) {
    return `Yesterday, ${time}`;
  }

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function LeadsList() {
  const supabase = useMemo(() => createClient(), []);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingLeadId, setUpdatingLeadId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadLeads() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("leads")
        .select(
          "id, name, email, phone, service, priority, status, created_at"
        )
        .order("created_at", { ascending: false });

      if (!active) return;

      if (error) {
        setError(error.message);
        setLeads([]);
      } else {
        setLeads((data ?? []) as Lead[]);
      }

      setLoading(false);
    }

    loadLeads();

    return () => {
      active = false;
    };
  }, [supabase]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        (lead.name ?? "").toLowerCase().includes(searchText) ||
        (lead.email ?? "").toLowerCase().includes(searchText) ||
        (lead.phone ?? "").toLowerCase().includes(searchText) ||
        (lead.service ?? "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || lead.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [leads, search, statusFilter, priorityFilter]);

  async function updateStatus(id: string, status: LeadStatus) {
    const previousLead = leads.find((lead) => lead.id === id);

    if (!previousLead || previousLead.status === status) {
      return;
    }

    setUpdatingLeadId(id);
    setError("");

    const { data, error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", id)
      .select("id")
      .single();

    if (error || !data) {
      setError(
        error?.message ?? "Unable to update this customer's status."
      );
    } else {
      setLeads((current) =>
        current.map((lead) =>
          lead.id === id ? { ...lead, status } : lead
        )
      );
    }

    setUpdatingLeadId(null);
  }

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>CUSTOMER MANAGEMENT</div>
          <h1>All Leads</h1>
          <p>Manage your customer inquiries and opportunities.</p>
        </div>
      </div>

      <div className={styles.summary}>
        <div>
          <strong>{leads.length}</strong>
          <span>Total leads</span>
        </div>

        <div>
          <strong>
            {leads.filter((lead) => lead.status === "New").length}
          </strong>
          <span>New leads</span>
        </div>

        <div>
          <strong>
            {leads.filter((lead) => lead.status === "Contacted").length}
          </strong>
          <span>Contacted</span>
        </div>

        <div>
          <strong>
            {leads.filter((lead) => lead.status === "Converted").length}
          </strong>
          <span>Converted</span>
        </div>
      </div>

      <section className={styles.panel}>
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, phone or service..."
              aria-label="Search leads"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Normal">Normal</option>
          </select>
        </div>

        {error && (
          <div role="alert" className={styles.error}>
            {error}
          </div>
        )}

        <div className={styles.tableHeader}>
          <span>CUSTOMER</span>
          <span>SERVICE</span>
          <span>PRIORITY</span>
          <span>STATUS</span>
          <span>CREATED</span>
        </div>

        <div className={styles.leadList}>
          {loading ? (
            <div className={styles.empty}>
              <strong>Loading customers...</strong>
              <span>Please wait while we retrieve your leads.</span>
            </div>
          ) : filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => (
              <div className={styles.leadRow} key={lead.id}>
                <Link
                  href={`/dashboard/leads/${lead.id}`}
                  className={styles.customer}
                >
                  <div className={styles.avatar}>
                    {(lead.name || "?")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                  </div>

                  <div>
                    <strong>{lead.name}</strong>
                    <span>{lead.email || "No email provided"}</span>
                    <small>{lead.phone || "No phone provided"}</small>
                  </div>
                </Link>

                <div className={styles.service}>
                  {lead.service || "Not specified"}
                </div>

                <div>
                  <span
                    className={`${styles.badge} ${styles[(lead.priority || "Normal").toLowerCase()]
                      }`}
                  >
                    {lead.priority || "Normal"}
                  </span>
                </div>

                <div>
                  <select
                    className={`${styles.statusSelect} ${styles[(lead.status || "New").toLowerCase()]
                      }`}
                    value={lead.status}
                    disabled={updatingLeadId === lead.id}
                    onChange={(event) =>
                      updateStatus(
                        lead.id,
                        event.target.value as LeadStatus
                      )
                    }
                    aria-label={`Status for ${lead.name}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.created}>
                  {formatCreatedDate(lead.created_at)}
                </div>
              </div>
            ))
          ) : (
            <div className={styles.empty}>
              <strong>
                {leads.length === 0
                  ? "No customers yet"
                  : "No leads found"}
              </strong>

              <span>
                {leads.length === 0
                  ? "New customer inquiries will appear here."
                  : "Try changing your search or filters."}
              </span>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          Showing {loading ? "..." : filteredLeads.length} of{" "}
          {loading ? "..." : leads.length} leads
        </div>
      </section>
    </div>
  );
}
