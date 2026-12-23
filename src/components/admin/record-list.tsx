import Link from "next/link";
import { FileText, Pencil, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { deleteContent } from "@/app/admin/cms-actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { StatusBadge } from "@/components/admin/admin-ui";

type RecordSummary = {id:string;title:string;status:string;slug?:string;updated_at:string};

export function RecordList({records,base,table,subtitle,preview}:{records:RecordSummary[];base:string;table:string;subtitle?:(record:RecordSummary)=>ReactNode;preview?:(record:RecordSummary)=>string|null}) {
  if (!records.length) return <div className="admin-surface admin-dashboard-empty"><span className="admin-empty-icon"><FileText size={25} aria-hidden="true"/></span><strong>No records yet</strong><p>Use the new record button to create your first entry.</p></div>;
  return (
    <div className="admin-surface admin-record-list">
      <div className="admin-surface-header"><div><h2>Content records</h2><p>{records.length} {records.length===1?"entry":"entries"}</p></div></div>
      <div className="admin-record-header" aria-hidden="true"><span>Title / updated</span><span>Status</span><span>Actions</span></div>
      {records.map(record => {
        const previewHref = preview?.(record);
        return <article key={record.id} className="admin-record-row">
          <div className="admin-record-name"><span className="admin-contact-initial"><FileText size={17} aria-hidden="true"/></span><div><h3>{record.title}</h3><p>{subtitle?.(record)??`Updated ${new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeZone:"Africa/Lagos"}).format(new Date(record.updated_at))}`}</p></div></div>
          <StatusBadge value={record.status}/>
          <div className="admin-record-actions">
            {previewHref && <Link className="admin-row-button" href={previewHref} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} aria-hidden="true"/> Preview</Link>}
            <Link className="admin-row-button" href={`${base}?edit=${record.id}`}><Pencil size={14} aria-hidden="true"/> Edit</Link>
            <form action={deleteContent}><input type="hidden" name="table" value={table}/><input type="hidden" name="id" value={record.id}/><ConfirmDeleteButton/></form>
          </div>
        </article>;
      })}
    </div>
  );
}
