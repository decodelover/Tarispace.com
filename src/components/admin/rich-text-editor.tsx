"use client";
import StarterKit from "@tiptap/starter-kit";
import { EditorContent, useEditor } from "@tiptap/react";
import { Bold, Heading2, Italic, List, ListOrdered, Quote } from "lucide-react";
import { useState } from "react";

export function RichTextEditor({name,initialContent}:{name:string;initialContent?:string|null}){
 const [content,setContent]=useState(initialContent||"<p></p>");
 const editor=useEditor({extensions:[StarterKit],content,immediatelyRender:false,onUpdate:({editor})=>setContent(editor.getHTML())});
 if(!editor)return <textarea name={name} defaultValue={initialContent??""} className="min-h-48 w-full rounded-md border p-3"/>;
 const controls=[
  {label:"Bold",icon:Bold,run:()=>editor.chain().focus().toggleBold().run(),active:editor.isActive("bold")},
  {label:"Italic",icon:Italic,run:()=>editor.chain().focus().toggleItalic().run(),active:editor.isActive("italic")},
  {label:"Heading",icon:Heading2,run:()=>editor.chain().focus().toggleHeading({level:2}).run(),active:editor.isActive("heading",{level:2})},
  {label:"Bullets",icon:List,run:()=>editor.chain().focus().toggleBulletList().run(),active:editor.isActive("bulletList")},
  {label:"Numbers",icon:ListOrdered,run:()=>editor.chain().focus().toggleOrderedList().run(),active:editor.isActive("orderedList")},
  {label:"Quote",icon:Quote,run:()=>editor.chain().focus().toggleBlockquote().run(),active:editor.isActive("blockquote")},
 ];
 return <div className="mt-2 overflow-hidden rounded-md border border-input bg-white focus-within:ring-2 focus-within:ring-gold-dark"><div className="flex flex-wrap gap-1 border-b bg-milk p-2">{controls.map(({label,icon:Icon,run,active})=><button key={label} type="button" title={label} aria-label={label} aria-pressed={active} onClick={run} className={`rounded p-2 hover:bg-white ${active?"bg-white text-gold-dark":""}`}><Icon className="size-4"/></button>)}</div><EditorContent editor={editor} className="[&_.ProseMirror]:min-h-56 [&_.ProseMirror]:px-4 [&_.ProseMirror]:py-3 [&_.ProseMirror]:text-sm [&_.ProseMirror]:leading-7 [&_.ProseMirror]:outline-2 [&_.ProseMirror]:outline-offset-[-2px] [&_.ProseMirror]:outline-transparent focus-within:[&_.ProseMirror]:outline-gold-dark"/><input type="hidden" name={name} value={content} readOnly/></div>;
}
