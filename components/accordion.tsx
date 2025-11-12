"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface AccordionItemProps {
  title: string
  content: React.ReactNode
  open?: boolean
}

function AccordionItem({ title, content, open = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(open)

  return (
    <div className="border border-border rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-4 flex justify-between items-center hover:bg-secondary/50 transition"
      >
        <span className="font-semibold">{title}</span>
        <ChevronDown size={20} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && <div className="px-4 py-4 border-t border-border bg-background/50">{content}</div>}
    </div>
  )
}

interface AccordionProps {
  items: AccordionItemProps[]
}

export function Accordion({ items }: AccordionProps) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <AccordionItem key={index} {...item} />
      ))}
    </div>
  )
}
