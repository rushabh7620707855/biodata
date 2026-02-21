'use client'

import { useRef, useState } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  arrayMove,
  rectSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { createClient } from '@/lib/supabase/client'
import type { BiodataPhoto } from '@/types/biodata'

interface BiodataPhotosProps {
  biodataId: string
  userId: string
  initialPhotos: BiodataPhoto[]
}

// ── Individual sortable photo tile ──────────────────────────────────────────
function SortablePhoto({
  photo,
  index,
  onDelete,
}: {
  photo: BiodataPhoto
  index: number
  onDelete: (photo: BiodataPhoto) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: photo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : 'auto',
  }

  const isPrimary = index === 0

  return (
    <div ref={setNodeRef} style={style} className="flex flex-col">
      <div
        className={`relative overflow-hidden rounded-xl cursor-grab active:cursor-grabbing ${
          isPrimary
            ? 'ring-2 ring-yellow-400 ring-offset-2'
            : 'ring-1 ring-gray-200'
        }`}
        style={{ aspectRatio: '1/1' }}
        {...attributes}
        {...listeners}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt="Biodata photo"
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Position badge */}
        <div
          className={`absolute top-2 left-2 rounded-full px-2 py-0.5 text-xs font-bold shadow ${
            isPrimary
              ? 'bg-yellow-400 text-yellow-900'
              : 'bg-black/50 text-white'
          }`}
        >
          {isPrimary ? '★ Primary' : index + 1}
        </div>

        {/* Delete — stop drag propagation so click works */}
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onDelete(photo)}
          className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white text-xs transition hover:bg-red-500"
          title="Remove"
        >
          ✕
        </button>
      </div>

      {/* Caption below */}
      <p className={`mt-1.5 text-center text-xs ${isPrimary ? 'font-semibold text-yellow-600' : 'text-gray-400'}`}>
        {isPrimary ? '↑ Drag others here to make primary' : `Position ${index + 1}`}
      </p>
    </div>
  )
}

// ── Main component ───────────────────────────────────────────────────────────
export default function BiodataPhotos({ biodataId, userId, initialPhotos }: BiodataPhotosProps) {
  const [photos, setPhotos] = useState<BiodataPhoto[]>(initialPhotos)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  // ── Upload ─────────────────────────────────────────────────────────────────
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0) return

    setUploading(true)
    setError('')
    const supabase = createClient()
    const newPhotos: BiodataPhoto[] = []

    for (const file of files) {
      const ext = file.name.split('.').pop()
      const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: uploadErr } = await supabase.storage
        .from('biodata-photos')
        .upload(path, file, { upsert: false })

      if (uploadErr) { setError('Upload failed: ' + uploadErr.message); continue }

      const { data: urlData } = supabase.storage.from('biodata-photos').getPublicUrl(path)

      // sort_order = after all existing + already-inserted new photos
      const sortOrder = photos.length + newPhotos.length
      const isPrimary = sortOrder === 0 // only the very first-ever photo

      const { data: inserted, error: dbErr } = await supabase
        .from('biodata_photos')
        .insert({
          biodata_id: biodataId,
          url: urlData.publicUrl,
          is_primary: isPrimary,
          sort_order: sortOrder,
        })
        .select()
        .single()

      if (dbErr) setError('Failed to save photo: ' + dbErr.message)
      else if (inserted) newPhotos.push(inserted as BiodataPhoto)
    }

    setPhotos((prev) => [...prev, ...newPhotos])
    setUploading(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // ── Drag end — reorder + persist sort_order + primary to DB ──────────────
  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = photos.findIndex((p) => p.id === active.id)
    const newIndex = photos.findIndex((p) => p.id === over.id)
    const reordered = arrayMove(photos, oldIndex, newIndex).map((p, i) => ({
      ...p,
      sort_order: i,
      is_primary: i === 0,
    }))

    setPhotos(reordered)
    await persistOrder(reordered)
  }

  async function persistOrder(ordered: BiodataPhoto[]) {
    const supabase = createClient()
    // Update each photo's sort_order and is_primary in parallel
    await Promise.all(
      ordered.map((p) =>
        supabase
          .from('biodata_photos')
          .update({ sort_order: p.sort_order, is_primary: p.is_primary })
          .eq('id', p.id)
      )
    )
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  async function handleDelete(photo: BiodataPhoto) {
    if (!confirm('Remove this photo?')) return
    const supabase = createClient()
    await supabase.from('biodata_photos').delete().eq('id', photo.id)

    const remaining = photos
      .filter((p) => p.id !== photo.id)
      .map((p, i) => ({ ...p, sort_order: i, is_primary: i === 0 }))

    setPhotos(remaining)
    // Re-persist order so sort_order stays contiguous
    if (remaining.length > 0) await persistOrder(remaining)
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div>
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Photos</h3>
          {photos.length > 1 && (
            <p className="mt-0.5 text-xs text-gray-400">
              Drag to reorder · Position 1 is always your primary photo shown on templates
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex-shrink-0 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-60"
        >
          {uploading ? 'Uploading…' : '+ Add Photos'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {error && (
        <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
      )}

      {photos.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-10 text-gray-400 transition hover:border-indigo-300 hover:text-indigo-400"
        >
          <span className="text-3xl mb-2">📷</span>
          <p className="text-sm">Click to upload photos</p>
          <p className="text-xs mt-1">JPG, PNG or WebP · Multiple allowed</p>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={photos.map((p) => p.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {photos.map((photo, index) => (
                <SortablePhoto
                  key={photo.id}
                  photo={photo}
                  index={index}
                  onDelete={handleDelete}
                />
              ))}

              {/* Add more tile */}
              <div className="flex flex-col">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 text-gray-400 transition hover:border-indigo-300 hover:text-indigo-400"
                  style={{ aspectRatio: '1/1' }}
                >
                  <span className="text-2xl">+</span>
                  <span className="text-xs mt-1">Add more</span>
                </div>
                <p className="mt-1.5 text-center text-xs text-transparent select-none">·</p>
              </div>
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  )
}
