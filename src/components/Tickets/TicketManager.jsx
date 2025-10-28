import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../contexts/ToastContext'; // ADD THIS IMPORT
import './TicketManager.css';

const TicketManager = () => {
  const [tickets, setTickets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'open',
    priority: 'medium'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false); // ADD LOADING STATE
  const { addToast } = useToast(); // ADD TOAST HOOK

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    try {
      const savedTickets = localStorage.getItem('ticketapp_tickets');
      if (savedTickets) {
        setTickets(JSON.parse(savedTickets));
      }
    } catch (error) {
      console.error('Failed to load tickets:', error);
      addToast('Failed to load tickets. Please retry.', 'error');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    if (!['open', 'in_progress', 'closed'].includes(formData.status)) {
      newErrors.status = 'Invalid status';
    }
    
    if (formData.description && formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addToast('Please fix validation errors before submitting.', 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

      if (editingTicket) {
        // Update existing ticket
        const updatedTickets = tickets.map(ticket =>
          ticket.id === editingTicket.id
            ? { 
                ...formData, 
                id: editingTicket.id, 
                createdAt: editingTicket.createdAt,
                updatedAt: new Date().toISOString() 
              }
            : ticket
        );
        setTickets(updatedTickets);
        localStorage.setItem('ticketapp_tickets', JSON.stringify(updatedTickets));
        setEditingTicket(null);
        addToast('Ticket updated successfully!', 'success');
      } else {
        // Create new ticket
        const newTicket = {
          ...formData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        const updatedTickets = [...tickets, newTicket];
        setTickets(updatedTickets);
        localStorage.setItem('ticketapp_tickets', JSON.stringify(updatedTickets));
        addToast('Ticket created successfully!', 'success');
      }

      setShowForm(false);
      resetForm();
    } catch (error) {
      console.error('Failed to save ticket:', error);
      addToast('Failed to save ticket. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (ticket) => {
    setFormData({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority
    });
    setEditingTicket(ticket);
    setShowForm(true);
  };

  const handleDelete = async (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      try {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API call
        
        const updatedTickets = tickets.filter(ticket => ticket.id !== ticketId);
        setTickets(updatedTickets);
        localStorage.setItem('ticketapp_tickets', JSON.stringify(updatedTickets));
        addToast('Ticket deleted successfully!', 'success');
      } catch (error) {
        console.error('Failed to delete ticket:', error);
        addToast('Failed to delete ticket. Please try again.', 'error');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    });
    setErrors({});
    setEditingTicket(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#10b981';
      case 'in_progress': return '#f59e0b';
      case 'closed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status) => {
    return status.replace('_', ' ');
  };

  return (
    <div className="ticket-manager">
      {/* Navigation Header */}
      <div className="ticket-navigation">
        <div className="container">
          <Link to="/dashboard" className="back-link">
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="ticket-header">
          <h1>Ticket Management</h1>
          <button 
            className="btn-primary"
            onClick={() => setShowForm(true)}
            disabled={isLoading}
          >
            Create Ticket
          </button>
        </div>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>{editingTicket ? 'Edit Ticket' : 'Create New Ticket'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="title">Title *</label>
                  <input
                    type="text"
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className={errors.title ? 'error' : ''}
                    placeholder="Enter ticket title"
                    disabled={isLoading}
                  />
                  {errors.title && <span className="error-message">{errors.title}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    placeholder="Enter ticket description"
                    className={errors.description ? 'error' : ''}
                    disabled={isLoading}
                  />
                  {errors.description && <span className="error-message">{errors.description}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="status">Status *</label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className={errors.status ? 'error' : ''}
                    disabled={isLoading}
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>
                  {errors.status && <span className="error-message">{errors.status}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    disabled={isLoading}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving...' : (editingTicket ? 'Update Ticket' : 'Create Ticket')}
                  </button>
                  <button 
                    type="button" 
                    className="btn-secondary"
                    onClick={() => {
                      setShowForm(false);
                      resetForm();
                    }}
                    disabled={isLoading}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="tickets-grid">
          {tickets.map(ticket => (
            <div key={ticket.id} className="ticket-card">
              <div className="ticket-header">
                <h3>{ticket.title}</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(ticket.status) }}
                >
                  {getStatusText(ticket.status)}
                </span>
              </div>
              <p className="ticket-description">
                {ticket.description || 'No description provided'}
              </p>
              <div className="ticket-meta">
                <span className={`priority priority-${ticket.priority}`}>
                  {ticket.priority} priority
                </span>
                <span className="created-date">
                  Created: {new Date(ticket.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="ticket-actions">
                <button 
                  className="btn-edit"
                  onClick={() => handleEdit(ticket)}
                  disabled={isLoading}
                >
                  Edit
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => handleDelete(ticket.id)}
                  disabled={isLoading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {tickets.length === 0 && (
          <div className="empty-state">
            <p>No tickets found. Create your first ticket to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketManager;