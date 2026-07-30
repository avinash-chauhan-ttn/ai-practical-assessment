import { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api';
import { StatusBadge, PriorityBadge, ErrorBanner } from '../components';
import { formatDate } from '../utils';

export default function TicketDetail({ users }) {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [form, setForm] = useState({});
  const [comment, setComment] = useState('');
  const [commentBy, setCommentBy] = useState(3);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadTicket = useCallback(() => {
    setLoading(true);
    setError(null);
    return api
      .getTicket(id)
      .then((data) => {
        setTicket(data);
        setForm({
          title: data.title,
          description: data.description,
          priority: data.priority,
          assignedTo: data.assignedTo ?? '',
          status: data.status,
        });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    loadTicket();
  }, [loadTicket]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const body = {
        title: form.title,
        description: form.description,
        priority: form.priority,
        assignedTo: form.assignedTo ? Number(form.assignedTo) : null,
        status: form.status,
      };
      const updated = await api.updateTicket(id, body);
      setTicket(updated);
      setForm({
        title: updated.title,
        description: updated.description,
        priority: updated.priority,
        assignedTo: updated.assignedTo ?? '',
        status: updated.status,
      });
    } catch (err) {
      await loadTicket();
      setError(err);
    } finally {
      setSaving(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setError(null);
    try {
      await api.addComment(id, { message: comment, createdBy: Number(commentBy) });
      setComment('');
      await loadTicket();
    } catch (err) {
      setError(err);
    }
  };

  if (loading) return <p>Loading ticket...</p>;
  if (!ticket) return <p>Ticket not found. <Link to="/">Back to list</Link></p>;

  const allowedTransitions = ticket.allowedTransitions || [];
  const statusOptions = [ticket.status, ...allowedTransitions.filter((s) => s !== ticket.status)];

  return (
    <div>
      <p><Link to="/">← Back to tickets</Link></p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Ticket #{ticket.id}</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>
      </div>

      <ErrorBanner error={error} />

      <form className="card" onSubmit={handleSave} style={{ marginBottom: '1rem' }}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={form.title} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" value={form.description} onChange={handleChange} />
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="assignedTo">Assignee</label>
            <select id="assignedTo" name="assignedTo" value={form.assignedTo} onChange={handleChange}>
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {allowedTransitions.length > 0 && (
            <small style={{ color: 'var(--muted)' }}>
              Allowed transitions: {allowedTransitions.join(', ')}
            </small>
          )}
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
          Created by {ticket.creatorName} on {formatDate(ticket.createdAt)}
        </p>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      <div className="card">
        <h3>Comments ({ticket.comments?.length || 0})</h3>
        {ticket.comments?.map((c) => (
          <div key={c.id} className="comment">
            <div className="comment-meta">{c.authorName} · {formatDate(c.createdAt)}</div>
            <div>{c.message}</div>
          </div>
        ))}
        <form onSubmit={handleComment} style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label htmlFor="comment">Add comment</label>
            <textarea id="comment" value={comment} onChange={(e) => setComment(e.target.value)} />
          </div>
          <div className="form-group">
            <label htmlFor="commentBy">Comment as</label>
            <select id="commentBy" value={commentBy} onChange={(e) => setCommentBy(e.target.value)}>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-secondary">Add Comment</button>
        </form>
      </div>
    </div>
  );
}
