import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import type { ReactNode } from "react";

/** A focused list or editor view, rather than two competing panes. */
export function ContentManager({ base, creating, editing, missing, singular, list, editor }: {
  base: string; creating: boolean; editing: boolean; missing: boolean; singular: string; list: ReactNode; editor: ReactNode;
}) {
  const showEditor = creating || editing;
  return (
    <section className="admin-manager">
      <div className="admin-manager-toolbar">
        {showEditor ? <Link href={base} className="admin-secondary-button"><ArrowLeft size={16} aria-hidden="true"/> Back to records</Link> : <div><h2>All records</h2><p>Review, edit or preview existing entries.</p></div>}
        {!showEditor && <Link href={base+"?new=1"} className="admin-primary-button"><Plus size={18} aria-hidden="true"/> New {singular}</Link>}
      </div>
      {missing && <p role="alert" className="admin-data-warning">That record could not be found. Choose an existing record to edit.</p>}
      {showEditor ? <div className="admin-editor-panel">{editor}</div> : list}
    </section>
  );
}
