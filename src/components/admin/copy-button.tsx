"use client";
import { useState } from "react";
export function CopyButton({value,label}:{value:string;label:string}){const [copied,setCopied]=useState(false);return <button type="button" onClick={async()=>{await navigator.clipboard.writeText(value);setCopied(true);window.setTimeout(()=>setCopied(false),1600)}} className="rounded-md border px-3 py-2 text-xs font-semibold hover:border-gold-dark hover:text-gold-dark">{copied?"Copied":label}</button>}
