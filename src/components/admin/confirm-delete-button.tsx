"use client";
export function ConfirmDeleteButton({label="Delete"}:{label?:string}){return <button type="submit" onClick={(event)=>{if(!window.confirm("Delete this record permanently? This cannot be undone."))event.preventDefault()}} className="text-xs font-semibold text-red-700 hover:text-red-900">{label}</button>}
