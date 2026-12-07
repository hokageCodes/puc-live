'use client';

import dynamic from 'next/dynamic';
import { ArrowLeft, Image as ImageIcon, Link2, RefreshCw, Sparkles } from 'lucide-react';
import u from '../ui.module.css';
import c from './post.module.css';

const SimpleEditor = dynamic(() => import('../blog/SimpleEditor'), {
  ssr: false,
  loading: () => <div className={c.editor} style={{ height: 256 }} />,
});

export function PostLoading({ text }) {
  return (
    <div className={`${u.root} ${u.page}`}>
      <div className={`${u.card} ${c.loading} ${u.muted}`} role="status">
        <span className={c.spin} aria-hidden="true" />
        <p>{text}</p>
      </div>
    </div>
  );
}

// The look of the create and edit forms. Each page keeps its own saving logic and passes it in.
export default function PostFormView({
  title, intro, backLabel, headerAction, badge, error, busy, submitLabel, busyLabel, tip, bodyHint,
  formData, tagList, coverFile, onFile, requireCover,
  onChange, onTitle, onSlug, onResetSlug, onContent, onToggleFeatured, onSubmit, onCancel,
}) {
  const previewUrl = formData.coverImage?.trim();
  const isScheduled = formData.status === 'scheduled';

  return (
    <div className={`${u.root} ${u.page}`}>
      <header className={c.head}>
        <div className={c.headText}>
          <button type="button" onClick={onCancel} className={`${u.ghost} ${c.back}`}>
            <ArrowLeft aria-hidden="true" />
            {backLabel}
          </button>
          <h1 className={u.title}>{title}</h1>
          <p className={u.sub}>{intro}</p>
        </div>
        <div className={c.actions}>
          {headerAction && (
            <button type="button" onClick={headerAction.onClick} className={u.ghost}>
              <RefreshCw aria-hidden="true" />
              {headerAction.label}
            </button>
          )}
          <span className={c.state}><Sparkles aria-hidden="true" />{badge}</span>
        </div>
      </header>

      {error && <div className={u.notice} role="alert">{error}</div>}

      <form onSubmit={onSubmit} className={c.form}>
        <div className={c.stack}>
          <section className={`${u.card} ${u.pad}`}>
            <div className={c.fields}>
              <div className={c.field}>
                <label htmlFor="post-title">Title *</label>
                <input id="post-title" type="text" name="title" value={formData.title} onChange={onTitle} required placeholder="Paulusoro & Co. wins landmark arbitration..." />
              </div>

              <div className={c.slugRow}>
                <div className={c.field}>
                  <label htmlFor="post-slug">URL slug *</label>
                  <input id="post-slug" type="text" name="slug" value={formData.slug} onChange={onSlug} required placeholder="paulusoro-wins-arbitration" />
                  <p className={c.path}><Link2 aria-hidden="true" />/news/{formData.slug || 'your-slug'}</p>
                </div>
                <button type="button" onClick={onResetSlug} className={`${u.ghost} ${c.small}`}>Auto-generate</button>
              </div>

              <div className={c.field}>
                <label htmlFor="post-excerpt">Excerpt</label>
                <textarea id="post-excerpt" name="excerpt" value={formData.excerpt} onChange={onChange} placeholder="Short summary that appears on listings and previews." />
              </div>

              <div className={c.field}>
                <label htmlFor="post-author">Author(s)</label>
                <input id="post-author" type="text" name="author" value={formData.author} onChange={onChange} placeholder="John Doe, Jane Smith" />
                <p className={c.hint}>Enter author name(s). Separate multiple authors with commas.</p>
              </div>

              <div className={c.field}>
                <label htmlFor="post-tags">Tags (comma-separated)</label>
                <input id="post-tags" type="text" name="tags" value={formData.tags} onChange={onChange} placeholder="litigation, arbitration, dispute resolution" />
                {tagList.length > 0 && (
                  <p className={c.hash}>{tagList.map((tag) => <span key={tag}>#{tag}</span>)}</p>
                )}
              </div>
            </div>
          </section>

          <section className={`${u.card} ${u.pad}`}>
            <div className={c.sectionHead}>
              <h2 className={u.h2}>Article body</h2>
              <p>{bodyHint}</p>
            </div>
            <div className={c.editor}><SimpleEditor value={formData.content} onChange={onContent} /></div>
          </section>
        </div>

        <aside className={c.stack}>
          <section className={`${u.card} ${u.pad}`}>
            <div className={c.sectionHead}>
              <h2 className={u.h2}>Cover image *</h2>
              <p>Provide an absolute URL. Recommended 1600×900px.</p>
            </div>
            <div className={c.fields}>
              <div className={c.cover}>
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="Cover preview" />
                ) : (
                  <div className={c.noCover}><ImageIcon aria-hidden="true" /> No cover image yet</div>
                )}
              </div>

              {onFile && (
                <div>
                  <input id="cover-file-input" type="file" accept="image/*" onChange={onFile} className={c.sr} />
                  <label htmlFor="cover-file-input" className={c.drop}>
                    <ImageIcon aria-hidden="true" />
                    <div>
                      <b>Upload image from your device</b>
                      <span>PNG, JPG — up to 5MB</span>
                      {coverFile ? <span>Selected: {coverFile.name}</span> : null}
                    </div>
                  </label>
                </div>
              )}

              <div className={c.field}>
                <label htmlFor="post-cover">{onFile ? 'Or paste an external image URL' : 'Image URL'}</label>
                <input id="post-cover" type="url" name="coverImage" value={formData.coverImage} onChange={onChange} required={requireCover} placeholder="https://assets.paulusoro.com/blog/cover.jpg" />
              </div>
            </div>
          </section>

          <section className={`${u.card} ${u.pad}`}>
            <div className={c.fields}>
              <div className={c.field}>
                <label htmlFor="post-status">Publishing status *</label>
                <select id="post-status" name="status" value={formData.status} onChange={onChange}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>

              {isScheduled && (
                <div className={c.field}>
                  <label htmlFor="post-schedule">Schedule date</label>
                  <input id="post-schedule" type="datetime-local" name="scheduledAt" value={formData.scheduledAt} onChange={onChange} />
                </div>
              )}

              <div className={c.switchRow}>
                <div id="feature-label">
                  <b>Feature this post</b>
                  <span className="t" style={{ display: 'block', fontSize: 14.5 }}>{formData.featured !== undefined && tip?.feature}</span>
                </div>
                <button type="button" role="switch" aria-checked={formData.featured} aria-labelledby="feature-label" className={c.switch} onClick={onToggleFeatured}><i /></button>
              </div>
            </div>
          </section>
        </aside>

        <footer className={`${u.card} ${u.pad} ${c.foot}`}>
          <p className={`${u.muted}`} style={{ fontSize: 15 }}>{tip?.footer}</p>
          <div className={c.btns}>
            <button type="button" onClick={onCancel} className={u.ghost}>Cancel</button>
            <button type="submit" disabled={busy} className={u.btn}>{busy ? busyLabel : submitLabel}</button>
          </div>
        </footer>
      </form>
    </div>
  );
}
