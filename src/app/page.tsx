
"use client";

import { useMemo, useState } from "react";

type Lead = {
  id: number;
  name: string;
  email: string;
  service: string;
  date: string;
  priority: "High" | "Medium" | "Low";
  status: "New" | "Contacted" | "Qualified" | "Converted";
};

const initialLeads: Lead[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    service: "Emergency Plumbing",
    date: "Today, 9:30 AM",
    priority: "High",
    status: "New",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    service: "AC Repair",
    date: "Today, 8:45 AM",
    priority: "High",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    service: "Roof Inspection",
    date: "Yesterday",
    priority: "Medium",
    status: "New",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    service: "Home Cleaning",
    date: "Yesterday",
    priority: "Low",
    status: "Qualified",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@example.com",
    service: "HVAC Installation",
    date: "Dec 18",
    priority: "Medium",
    status: "Contacted",
  },
];

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    priority: "Medium" as Lead["priority"],
  });

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase()) ||
        lead.service.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || lead.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [leads, search, filter]);

  function handleAddLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newLead: Lead = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      service: form.service.trim(),
      date: "Just now",
      priority: form.priority,
      status: "New",
    };

    setLeads((current) => [newLead, ...current]);

    setForm({
      name: "",
      email: "",
      service: "",
      priority: "Medium",
    });

    setFilter("All");
    setSearch("");
    setShowForm(false);
  }

  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const totalLeads = 128 + leads.length - initialLeads.length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-6 md:block">
          <div className="mb-10">
            <h1 className="text-xl font-bold text-blue-700">
              Lead Rescue AI
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Smart lead management
            </p>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            <div className="rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-700">
              ▦ Dashboard
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-600">
              ◉ All Leads
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-600">
              ✉ Inbox
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-600">
              ◷ Follow-ups
            </div>
          </nav>

          <p className="mb-3 mt-10 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Settings
          </p>

          <div className="rounded-lg px-4 py-3 text-slate-600">
            ⚙ Settings
          </div>

          <div className="mt-16 rounded-xl bg-blue-50 p-4">
            <p className="font-semibold text-blue-800">
              Need assistance?
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Your AI assistant is ready to help.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 p-5 md:p-8">
          <header className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                Workspace / Overview
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Dashboard
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Here&apos;s what&apos;s happening with your leads.
              </p>
            </div>

            <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm">
              🔔 Notifications
            </button>
          </header>

          {/* Statistics */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Leads"
              value={totalLeads}
              icon="◎"
              note="+12.5%"
            />
            <StatCard
              title="New Leads"
              value={newLeads + 22}
              icon="✉"
              note="+8.2%"
            />
            <StatCard
              title="Needs Follow-up"
              value={18}
              icon="◷"
              note="Action needed"
            />
            <StatCard
              title="Converted"
              value={42}
              icon="✓"
              note="+16.4%"
            />
          </section>

          {/* Lead Pipeline */}
          <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold">Lead Pipeline</h3>
            <p className="mb-6 mt-1 text-sm text-slate-500">
              Sample distribution of your leads.
            </p>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                { name: "New", value: 24, color: "bg-blue-500" },
                { name: "Contacted", value: 36, color: "bg-violet-500" },
                { name: "Qualified", value: 26, color: "bg-amber-500" },
                { name: "Converted", value: 42, color: "bg-emerald-500" },
              ].map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm text-slate-500">
                      {item.name}
                    </span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${(item.value / 42) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Leads */}
          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 md:flex-row md:items-center">
              <div>
                <h3 className="text-lg font-semibold">Recent Leads</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your incoming customer inquiries.
                </p>
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                + Add Lead
              </button>
            </div>

            <div className="flex flex-col gap-3 p-6 md:flex-row">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customers or services..."
                className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none"
              >
                <option value="All">All statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Converted">Converted</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Priority</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="font-medium">{lead.name}</p>
                        <p className="text-xs text-slate-400">
                          {lead.email}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        {lead.service}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                        {lead.date}
                      </td>
                      <td className="px-6 py-4">
                        <PriorityBadge priority={lead.priority} />
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={lead.status} />
                      </td>
                    </tr>
                  ))}

                  {filteredLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-10 text-center text-slate-400"
                      >
                        No leads found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
              Showing {filteredLeads.length} of {leads.length} leads
            </div>
          </section>

          <footer className="py-6 text-center text-xs text-slate-400">
            Lead Rescue AI · Development Preview
          </footer>
        </main>
      </div>

      {/* Add Lead Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Add New Lead</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the customer&apos;s information.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="text-xl text-slate-400 hover:text-slate-700"
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddLead} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Customer Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Robert Johnson"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="customer@example.com"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Service Required
                </label>
                <input
                  required
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  placeholder="e.g. Plumbing Repair"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Priority
                </label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      priority: e.target.value as Lead["priority"],
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 outline-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    console.log("ADD_LEAD_CLICKED");
                    setShowForm(true);
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  + Add Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  note,
}: {
  title: string;
  value: number;
  icon: string;
  note: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <span className="text-xl text-blue-600">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-xs text-emerald-600">{note}</p>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: Lead["priority"] }) {
  const styles = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-600",
    Low: "bg-slate-100 text-slate-600",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[priority]}`}>
      {priority}
    </span>
  );
}

function StatusBadge({ status }: { status: Lead["status"] }) {
  const styles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-violet-50 text-violet-600",
    Qualified: "bg-amber-50 text-amber-600",
    Converted: "bg-emerald-50 text-emerald-600",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
