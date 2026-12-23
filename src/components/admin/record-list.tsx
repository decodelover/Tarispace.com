import Link from "next/link";
import type { ReactNode } from "react";
import { deleteContent } from "@/app/admin/cms-actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { EmptyAdmin, StatusBadge } from "@/components/admin/admin-ui";

export function RecordList({records,base,table,subtitle,preview}:{records:Array<{id:string;title:string;status:string;slug?:string;updated_at:string}>;base:string;table:string;subtitle?:(record:(typeof records)[number])=>ReactNode;preview?:(record:(typeof records)[number])=>string|null}) {
 if(!records.length)return <EmptyAdmin>No records yet. Use the form to create the first one.</EmptyAdmin>;
 return <div className="admin-record-list overflow-hidden rounded-xl border border-foreground/10 bg-white"><div className="divide-y divide-foreground/10">{records.map(record=><article key={record.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-3"><h2 className="truncate font-semibold">{record.title}</h2><StatusBadge value={record.status}/></div><p className="mt-2 text-xs text-muted-foreground">{subtitle?.(record)??`Updated ${new Intl.DateTimeFormat("en-NG",{dateStyle:"medium"}).format(new Date(record.updated_at))}`}</p></div><div className="admin-record-actions flex flex-wrap gap-2">{preview?.(record)?<Link className="rounded-md border px-3 py-2 text-xs font-semibold hover:border-gold-dark hover:text-gold-dark" href={preview(record)!} target="_blank">Preview</Link>:null}<Link className="rounded-md border px-3 py-2 text-xs font-semibold hover:border-gold-dark hover:text-gold-dark" href={`${base}?edit=${record.id}`}>Edit</Link><form action={deleteContent}><input type="hidden" name="table" value={table}/><input type="hidden" name="id" value={record.id}/><ConfirmDeleteButton/></form></div></article>)}</div></div>;
}
