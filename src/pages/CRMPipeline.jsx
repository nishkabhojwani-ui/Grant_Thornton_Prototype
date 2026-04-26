import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { Plus, ChevronRight } from 'lucide-react'

export default function CRMPipeline() {
  const { leads, moveLead, addLead, trainers, role } = useContext(AppContext)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    clientName: '',
    courseInterest: '',
    estValue: '',
    trainerId: 1,
    source: 'Referral',
    notes: '',
  })

  const handleAddLead = (e) => {
    e.preventDefault()
    if (!formData.clientName || !formData.courseInterest || !formData.estValue) {
      alert('Please fill in required fields')
      return
    }

    addLead({
      ...formData,
      estValue: parseFloat(formData.estValue),
    })
    setIsModalOpen(false)
    setFormData({
      clientName: '',
      courseInterest: '',
      estValue: '',
      trainerId: 1,
      source: 'Referral',
      notes: '',
    })
  }

  const stages = ['Normal Lead', 'Hot Lead', 'Closed Lead']
  const canEdit = ['Admin', 'Manager'].includes(role)

  const getLeadsByStage = (stage) => leads.filter(l => l.stage === stage)

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F7F7F8' }}>
      <div style={{ padding: '28px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>CRM Pipeline</h2>
          {canEdit && (
            <Button onClick={() => setIsModalOpen(true)} variant="primary">
              <Plus size={18} style={{ marginRight: '8px' }} /> Add Lead
            </Button>
          )}
        </div>

        {/* Kanban Board */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {stages.map(stage => {
            const stageLeads = getLeadsByStage(stage)
            return (
              <div key={stage} style={{ backgroundColor: '#F0EBF5', borderRadius: '12px', padding: '16px', minHeight: '400px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1A1A1A', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #E5D4F0', margin: '0 0 16px 0' }}>
                  {stage}
                  <span style={{ backgroundColor: '#6B2D8B', color: 'white', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: '600', marginLeft: '8px', display: 'inline-block' }}>
                    {stageLeads.length}
                  </span>
                </h3>

                <div>
                  {stageLeads.map(lead => (
                    <div key={lead.id} style={{ backgroundColor: 'white', borderRadius: '10px', padding: '16px', marginBottom: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderLeft: '3px solid #6B2D8B', cursor: 'pointer', transition: 'all 0.2s' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                        <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{lead.clientName}</h4>
                        {canEdit && stage !== 'Closed Lead' && (
                          <button
                            onClick={() => {
                              const nextStageIdx = stages.indexOf(stage) + 1
                              if (nextStageIdx < stages.length) {
                                moveLead(lead.id, stages[nextStageIdx])
                              }
                            }}
                            style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: '#CCBBD6', fontSize: '20px', padding: 0, display: 'flex', alignItems: 'center' }}
                          >
                            <ChevronRight size={20} />
                          </button>
                        )}
                      </div>

                      <p style={{ fontSize: '13px', color: '#555', margin: '0 0 8px 0' }}>{lead.courseInterest}</p>

                      <div style={{ fontSize: '18px', fontWeight: '700', color: '#6B2D8B', marginBottom: '8px' }}>
                        ₹{lead.estValue}L
                      </div>

                      <div style={{ fontSize: '12px', color: '#888' }}>
                        <p style={{ margin: '0 0 4px 0' }}><strong>Trainer:</strong> {trainers.find(t => t.id === lead.trainerId)?.name}</p>
                        <p style={{ margin: '0' }}><strong>Source:</strong> {lead.source}</p>
                      </div>

                      {lead.notes && (
                        <p style={{ fontSize: '12px', color: '#27AE60', fontStyle: 'italic', marginTop: '8px', marginBottom: 0 }}>Converted to project</p>
                      )}
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <p style={{ color: '#CCBBD6', textAlign: 'center', padding: '32px 16px', margin: 0 }}>No leads</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add Lead Modal */}
      {isModalOpen && (
      <Modal onClose={() => setIsModalOpen(false)} title="Add New Lead" size="md">
        <form onSubmit={handleAddLead} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Client Name *</label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box' }}
              onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
              onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Course Interest *</label>
            <input
              type="text"
              value={formData.courseInterest}
              onChange={(e) => setFormData({ ...formData, courseInterest: e.target.value })}
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box' }}
              onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
              onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Est. Value (Lakhs) *</label>
              <input
                type="number"
                step="0.1"
                value={formData.estValue}
                onChange={(e) => setFormData({ ...formData, estValue: e.target.value })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box' }}
                onFocus={(e) => (e.target.style.borderColor = '#6B2D8B')}
                onBlur={(e) => (e.target.style.borderColor = '#D8D8D8')}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Trainer</label>
              <select
                value={formData.trainerId}
                onChange={(e) => setFormData({ ...formData, trainerId: parseInt(e.target.value) })}
                style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box' }}
              >
                {trainers.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Source</label>
            <select
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box' }}
            >
              <option>Referral</option>
              <option>Cold</option>
              <option>Inbound</option>
              <option>Event</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ border: '1px solid #D8D8D8', borderRadius: '8px', padding: '9px 13px', fontSize: '14px', width: '100%', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif', resize: 'vertical' }}
              rows="3"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button onClick={() => setIsModalOpen(false)} style={{ backgroundColor: 'white', color: '#6B2D8B', border: '1px solid #6B2D8B', borderRadius: '8px', padding: '10px 22px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s' }}>
              Cancel
            </button>
            <button type="submit" style={{ backgroundColor: '#6B2D8B', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 22px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s' }}>
              Create Lead
            </button>
          </div>
        </form>
      </Modal>
      )}
    </div>
  )
}
