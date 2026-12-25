
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import styles from "./LeadDetail.module.css";

type LeadDetailProps = {
  id: string;
};

type Lead = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  priority: string | null;
  status: string | null;
  created_at: string;
  notes: string | null;
};

export default function LeadDetail({ id }: LeadDetailProps) {
  const supabase = useMemo(() => createClient(), []);

  const [lead, setLead] = useState<Lead | null>(null);
  const [status, setStatus] = useState("New");
  const [priority, setPriority] = useState("Normal");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [notesMessage, setNotesMessage] = useState("");
  const [notesError, setNotesError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchLead() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("leads")
        .select(
          "id, name, email, phone, service, priority, status, created_at, notes"
        )
        .eq("id", id)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        setError(error.message);
        setLead(null);
      } else if (!data) {
        setError("This customer record could not be found.");
        setLead(null);
      } else {
        const customer = data as Lead;

        setLead(customer);
        setStatus(customer.status || "New");
        setPriority(customer.priority || "Normal");
        setNotes(customer.notes || "");
      }

      setLoading(false);
    }

    fetchLead();

    return () => {
      cancelled = true;
    };
  }, [id, supabase]);

  async function saveChanges() {
    if (!lead || saving) return;

    setSaving(true);
    setError("");
    setSaveMessage("");

    const { data, error } = await supabase
      .from("leads")
      .update({
        status,
        priority,
        updated_at: new Date().toISOString(),
      })
      .eq("id", lead.id)
      .select(
        "id, name, email, phone, service, priority, status, created_at, notes"
      )
      .single();

    if (error) {
      console.error("Failed to update customer:", error);
      setError(error.message);
    } else if (data) {
      const updatedLead = data as Lead;

      setLead(updatedLead);
      setStatus(updatedLead.status || "New");
      setPriority(updatedLead.priority || "Normal");
      setSaveMessage("Customer information saved successfully.");
    }

    setSaving(false);
  }

  async function saveNotes() {
    if (!lead || savingNotes) return;

    setSavingNotes(true);
    setNotesError("");
    setNotesMessage("");

    const { error } = await supabase
      .from("leads")
      .update({
        notes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", lead.id);

    if (error) {
      console.error("Failed to save notes:", error);
      setNotesError(error.message);
    } else {
      setLead((current) =>
        current ? { ...current, notes } : current
      );
      setNotesMessage("Notes saved successfully.");
    }

    setSavingNotes(false);
  }

  if (loading) {
    return (
      <div className={styles.notFound}>
        <p>Loading customer details...</p>
      </div>
    );
  }

  if (error && !lead) {
    return (
      <div className={styles.notFound}>
        <h2>Unable to load customer</h2>
        <p>{error}</p>
        <Link href="/dashboard/leads">Back to all leads</Link>
      </div>
    );
  }

  if (!lead) return null;

  const createdDate = new Date(lead.created_at).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  const firstName = lead.name.split(" ")[0];
  const service = lead.service || "Not specified";

  const hasChanges =
    status !== (lead.status || "New") ||
    priority !== (lead.priority || "Normal");

  const hasNoteChanges = notes !== (lead.notes || "");

  return (
    <div className={styles.page}>
      <Link href="/dashboard/leads" className={styles.backLink}>
        ← Back to all leads
      </Link>

      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>CUSTOMER RECORD</div>
          <h1>{lead.name}</h1>
          <p>Customer inquiry received on {createdDate}</p>
        </div>
        <span className={styles.sampleLabel}>LIVE DATABASE</span>
      </div>

      <div className={styles.layout}>
        <div className={styles.mainColumn}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Customer information</h2>
            </div>

            <div className={styles.contactGrid}>
              <div>
                <span className={styles.fieldLabel}>EMAIL ADDRESS</span>
                {lead.email ? (
                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                ) : (
                  <strong>Not provided</strong>
                )}
              </div>

              <div>
                <span className={styles.fieldLabel}>PHONE NUMBER</span>
                {lead.phone ? (
                  <a href={`tel:${lead.phone}`}>{lead.phone}</a>
                ) : (
                  <strong>Not provided</strong>
                )}
              </div>

              <div>
                <span className={styles.fieldLabel}>REQUESTED SERVICE</span>
                <strong>{service}</strong>
              </div>

              <div>
                <span className={styles.fieldLabel}>DATE RECEIVED</span>
                <strong>{createdDate}</strong>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Customer request</h2>
            </div>
            <p className={styles.description}>
              No additional request description is available yet.
            </p>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Conversation history</h2>
              <span className={styles.comingSoon}>
                INTEGRATION COMING SOON
              </span>
            </div>

            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>✉</div>
              <strong>No conversations yet</strong>
              <p>
                Customer messages and replies will appear here when your
                communication channels are connected.
              </p>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Internal notes</h2>
            </div>

            <textarea
              className={styles.notes}
              value={notes}
              onChange={(event) => {
                setNotes(event.target.value);
                setNotesMessage("");
                setNotesError("");
              }}
              placeholder="Add important details about this customer..."
              rows={4}
            />

            <button
              type="button"
              className={styles.saveButton}
              onClick={saveNotes}
              disabled={savingNotes || !hasNoteChanges}
            >
              {savingNotes ? "Saving notes..." : "Save notes"}
            </button>

            {notesMessage && (
              <p className={styles.saveSuccess}>{notesMessage}</p>
            )}

            {notesError && (
              <p className={styles.saveError}>{notesError}</p>
            )}
          </section>
        </div>

        <aside className={styles.sideColumn}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Lead management</h2>
            </div>

            <label className={styles.controlLabel}>
              Lead status
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  setSaveMessage("");
                }}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Converted</option>
                <option>Lost</option>
              </select>
            </label>

            <label className={styles.controlLabel}>
              Priority
              <select
                value={priority}
                onChange={(event) => {
                  setPriority(event.target.value);
                  setSaveMessage("");
                }}
              >
                <option>Urgent</option>
                <option>High</option>
                <option>Normal</option>
              </select>
            </label>

            <button
              type="button"
              className={styles.saveButton}
              onClick={saveChanges}
              disabled={saving || !hasChanges}
            >
              {saving ? "Saving..." : "Save changes"}
            </button>

            {saveMessage && (
              <p className={styles.saveSuccess}>{saveMessage}</p>
            )}

            {error && <p className={styles.saveError}>{error}</p>}
          </section>

          <section className={styles.aiCard}>
            <div className={styles.aiHeading}>
              <span>✦</span>
              <h2>AI assistant</h2>
            </div>

            <span className={styles.aiLabel}>SUGGESTED NEXT ACTION</span>
            <p>
              Review this customer's request and contact them to arrange
              assistance.
            </p>

            <div className={styles.aiTip}>
              <strong>Suggested response</strong>
              <p>
                Hi {firstName}, thanks for contacting us. We've received
                your request for {service.toLowerCase()}. Could you share
                a little more detail so we can assist you?
              </p>
            </div>

            <span className={styles.aiDisclaimer}>
              Example suggestion — not automatically sent.
            </span>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Next follow-up</h2>
            </div>

            <p className={styles.followUpText}>
              No follow-up scheduled.
            </p>

            <span className={styles.followUpHint}>
              Follow-up scheduling will be added in the next step.
            </span>
          </section>
        </aside>
      </div>
    </div>
  );
}
