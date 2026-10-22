/* Signed private Storage previews use expiring URLs that cannot be allowlisted as stable image sources. */
/* eslint-disable @next/next/no-img-element */
import { deleteMedia, uploadMedia } from "@/app/admin/cms-actions";
import { AdminPage } from "@/components/admin/admin-page";
import { AdminHeader, EmptyAdmin, Notice, SubmitButton, inputClass, labelClass } from "@/components/admin/admin-ui";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { CopyButton } from "@/components/admin/copy-button";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data = [] } = await supabase.from("media_assets").select("*").order("created_at", { ascending: false });
  const signed = await Promise.all((data ?? []).map(async (asset) => ({
    ...asset,
    url: (await supabase.storage.from("company-media").createSignedUrl(asset.storage_path, 900)).data?.signedUrl ?? null,
  })));

  return (
    <AdminPage>
      <AdminHeader eyebrow="Assets" title="Media library" description="Private storage with 15-minute signed previews. Accepted: JPG, PNG, WebP, AVIF, PDF up to 4 MB." />
      <Notice message={params.notice} tone={params.tone} />
      <form action={uploadMedia} className="mt-7 grid gap-4 rounded-xl border border-foreground/10 bg-white p-5 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <label><span className={labelClass}>File</span><input required type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif,application/pdf" className={inputClass} /></label>
        <label><span className={labelClass}>Accessible description (required for images)</span><input name="altText" className={inputClass} /></label>
        <SubmitButton>Upload asset</SubmitButton>
      </form>
      <div className="mt-7">
        {signed.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {signed.map((asset) => (
              <article key={asset.id} className="overflow-hidden rounded-xl border border-foreground/10 bg-white">
                {asset.mime_type.startsWith("image/") && asset.url
                  ? <img src={asset.url} alt={asset.alt_text ?? ""} className="aspect-video w-full object-cover" />
                  : <div className="grid aspect-video place-items-center bg-milk text-sm font-semibold">PDF document</div>}
                <div className="p-4">
                  <p className="truncate font-semibold">{asset.file_name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{(asset.size_bytes / 1024 / 1024).toFixed(2)} MB · private</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <CopyButton value={asset.storage_path} label="Copy storage path" />
                    {asset.url ? <><CopyButton value={asset.url} label="Copy signed URL" /><a href={asset.url} target="_blank" rel="noopener noreferrer" className="rounded-md border px-3 py-2 text-xs font-semibold hover:border-gold-dark hover:text-gold-dark">Open preview</a></> : null}
                    <form action={deleteMedia}><input type="hidden" name="id" value={asset.id} /><ConfirmDeleteButton /></form>
                  </div>
                  <p className="mt-3 break-all font-mono text-[0.65rem] text-muted-foreground">{asset.storage_path}</p>
                </div>
              </article>
            ))}
          </div>
        ) : <EmptyAdmin>No media assets have been uploaded.</EmptyAdmin>}
      </div>
    </AdminPage>
  );
}
