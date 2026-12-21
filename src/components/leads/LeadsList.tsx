
"use client";

import { useMemo, useState } from "react";
import styles from "./LeadsList.module.css";
import Link from "next/link";

type LeadStatus = "New" | "Contacted" | "Qualified" | "Converted" | "Lost";
type LeadPriority = "Urgent" | "High" | "Normal";

type Lead = {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  priority: LeadPriority;
  status: LeadStatus;
  created: string;
};

const initialLeads: Lead[] = [
  {
    id: 1,
    name: "Michael Anderson",
    email: "michael@example.com",
    phone: "(415) 555-0121",
    service: "Emergency plumbing",
    priority: "Urgent",
    status: "New",
    created: "Today, 9:42 AM",
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    email: "sarah@example.com",
    phone: "(415) 555-0142",
    service: "AC not cooling",
    priority: "High",
    status: "Contacted",
    created: "Today, 9:15 AM",
  },
  {
    id: 3,
    name: "James Wilson",
    email: "james@example.com",
    phone: "(415) 555-0163",
    service: "Water heater repair",
    priority: "High",
    status: "New",
    created: "Today, 8:30 AM",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    phone: "(415) 555-0184",
    service: "AC installation",
    priority: "Normal",
    status: "Qualified",
    created: "Yesterday",
  },
  {
    id: 5,
    name: "Robert Taylor",
    email: "robert@example.com",
    phone: "(415) 555-0195",
    service: "Pipe replacement",
    priority: "Normal",
    status: "Converted",
    created: "Yesterday",
  },
  {
    id: 6,
    name: "Jessica Brown",
    email: "jessica@example.com",
    phone: "(415) 555-0176",
    service: "Drain cleaning",
    priority: "Normal",
    status: "Lost",
    created: "Dec 18, 2026",
  },
];

const statuses: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Converted",
  "Lost",
];

export default function LeadsList() {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        lead.name.toLowerCase().includes(searchText) ||
        lead.email.toLowerCase().includes(searchText) ||
        lead.phone.includes(searchText) ||
        lead.service.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || lead.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [leads, search, statusFilter, priorityFilter]);

  function updateStatus(id: number, status: LeadStatus) {
    setLeads((current) =>
      current.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>CUSTOMER MANAGEMENT</div>
          <h1>All Leads</h1>
          <p>Manage your customer inquiries and opportunities.</p>
        </div>

        <div className={styles.sampleLabel}>SAMPLE DATA</div>
      </div>

      <div className={styles.summary}>
        <div>
          <strong>{leads.length}</strong>
          <span>Total leads</span>
        </div>
        <div>
          <strong>{leads.filter((lead) => lead.status === "New").length}</strong>
          <span>New leads</span>
        </div>
        <div>
          <strong>{leads.filter((lead) => lead.status === "Contacted").length}</strong>
          <span>Contacted</span>
        </div>
        <div>
          <strong>{leads.filter((lead) => lead.status === "Converted").length}</strong>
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
              <option key={status} value={status}>{status}</option>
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

        <div className={styles.tableHeader}>
          <span>CUSTOMER</span>
          <span>SERVICE</span>
          <span>PRIORITY</span>
          <span>STATUS</span>
          <span>CREATED</span>
        </div>

        <div className={styles.leadList}>
          {filteredLeads.map((lead) => (
            <div className={styles.leadRow} key={lead.id}>

              <Link
                href={`/dashboard/leads/${lead.id}`}
                className={styles.customer}
              >
                <div className={styles.avatar}>
                  {lead.name.split(" ").map((part) => part[0]).join("")}
                </div>
                <div>
                  <strong>{lead.name}</strong>
                  <span>{lead.email}</span>
                  <small>{lead.phone}</small>
                </div>
              </Link>


              <div className={styles.service}>{lead.service}</div>

              <div>
                <span className={`${styles.badge} ${styles[lead.priority.toLowerCase()]}`}>
                  {lead.priority}
                </span>
              </div>

              <div>
                <select
                  className={`${styles.statusSelect} ${styles[lead.status.toLowerCase()]}`}
                  value={lead.status}
                  onChange={(event) =>
                    updateStatus(lead.id, event.target.value as LeadStatus)
                  }
                  aria-label={`Status for ${lead.name}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className={styles.created}>{lead.created}</div>
            </div>
          ))}

          {filteredLeads.length === 0 && (
            <div className={styles.empty}>
              <strong>No leads found</strong>
              <span>Try changing your search or filters.</span>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          Showing {filteredLeads.length} of {leads.length} leads
        </div>
      </section>
    </div>
  );
}
