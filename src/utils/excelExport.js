import * as XLSX from 'xlsx'

export const exportMISToExcel = (appContext) => {
  const { projects, sessions, leads, revenue, changeLogs, trainers, clients } = appContext

  // Prepare sheets
  const revenuePipelineData = revenue.map(r => ({
    'Month': r.month,
    'Budgeted (Lakhs)': r.budget,
    'Actual (Lakhs)': r.actual,
    'Variance': r.budget - r.actual,
    'Status': r.actual >= r.budget ? 'On Track' : 'Behind',
  }))

  const projectsData = projects.map(p => {
    const client = clients.find(c => c.id === p.clientId)
    const trainer = trainers.find(t => t.id === p.trainerId)
    return {
      'Project Name': p.name,
      'Client': client?.name || 'Unknown',
      'Trainer': trainer?.name || 'Unknown',
      'Status': p.status,
      'Start Date': p.startDate,
      'End Date': p.endDate,
      'Revenue (Lakhs)': p.revenue,
    }
  })

  const leadsData = leads.map(l => {
    const trainer = trainers.find(t => t.id === l.trainerId)
    return {
      'Client Name': l.clientName,
      'Course Interest': l.courseInterest,
      'Stage': l.stage,
      'Est. Value (Lakhs)': l.estValue,
      'Trainer': trainer?.name || 'Unknown',
      'Source': l.source,
      'Date Added': l.dateAdded,
    }
  })

  const sessionsData = sessions.map(s => {
    const project = projects.find(p => p.id === s.projectId)
    return {
      'Date': s.date,
      'Session': s.title,
      'Project': project?.name || 'Unknown',
      'Trainer': s.trainer,
      'Client': s.client,
      'Duration (hrs)': s.duration,
    }
  })

  const changeLogData = changeLogs.map(c => ({
    'Timestamp': c.timestamp.toLocaleString(),
    'Actor': c.actor,
    'Action': c.action,
    'Entity': c.entity,
    'Old Value': c.oldValue || '-',
    'New Value': c.newValue || '-',
  }))

  // Create workbook
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(revenuePipelineData),
    'Revenue Pipeline'
  )
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(projectsData),
    'Projects'
  )
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(leadsData),
    'Leads'
  )
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(sessionsData),
    'Sessions'
  )
  XLSX.utils.book_append_sheet(
    wb,
    XLSX.utils.json_to_sheet(changeLogData),
    'Change Log'
  )

  // Download
  XLSX.writeFile(wb, 'GT_LnD_MIS_April2025.xlsx')
}
